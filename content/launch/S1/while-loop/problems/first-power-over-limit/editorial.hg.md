## Samasya

**2 poore numbers `a` (2 se 10^9) aur `L` (1 se 10^18). Sabse chhota `k ≥ 1` chhapo jisme `a^k > L`, bina kabhi aisi value nikaale jo 64 bits ko overflow kare.**

```text
Input:  3 100
Output: 5
```

Loop khud aasaan hai: jab tak `L` se aage na niklo, guna karte raho. Mushkil hissa aakhri guna hai. `L` se upar ki pehli power 10^27 jitni badi ho sakti hai, aur 64-bit number lagbhag 9.2 × 10^18 par ruk jaata hai. Jab wo usse aage jaata hai, to na rukta hai na chetaavni deta hai. Wo ghoom kar ek galat value ban jaata hai, aksar negative, aur loop bekaar values ke saath chalta rehta hai. Ye problem standard ilaaj sikhata hai: agla step lene se **pehle** poochho "kya wo bahut bada hoga?", guna ki jagah division se.

## Samasya samjho

**Input.** Ek line par `a` aur `L`. Starter ne dono ko pehle se 64-bit variables me padh liya hai.

- Kya `a` pehle se `L` se upar ho sakta hai? **Haan**, jaise `7 6`. Tab jawab 1 hai.
- Kya koi power bilkul `L` ho sakti hai? **Haan**, jaise `10 1000`. Barabar matlab upar nahi, isliye 1 round aur chahiye: jawab 4 hai.
- Kya loop hamesha khatam hoga? **Haan.** `a` kam se kam 2 hai, isliye power har round kam se kam double hoti hai. `a = 2` aur `L = 10^18` ke liye bhi jawab 60 hai.

**Output.** Ek number, round `k`.

**Process.** `p = a^k` rakho, `k = 1` se shuru karke. Jab tak agli power `p * a` abhi bhi `L` se upar nahi, us par jao. Phir ek aur round `L` ke paar jaata hai, jab tak `p` khud pehle se `L` se upar na ho.

> **Note:** Poore numbers `p`, `a` aur `L` ke liye, jahan `a > 0`, test `p * a <= L` wahi jawab deta hai jo `p <= L / a`, jahan `/` fraction gira deta hai. Doosra roop sirf divide karta hai, isliye kabhi overflow nahi ho sakta.

## Hal tak pahuncho

Chalo Trupti ke message ko round dar round follow karte hain.

**Udaharan 1:** `3 100` → `5`

3, 9, 27, 81 sab zyaada se zyaada 100 hain. 243 usse upar ka pehla hai, aur 243 = 3^5.

Kyun ye example? Ye pehla sample hai. Numbers chhote hain, isliye tum har round haath se check kar sakte ho aur loop condition ko kaam karte dekh sakte ho.

**Udaharan 2:** `1000000000 1000000000000000000` → `3`

10^9, phir 10^18. Agli power 10^27 hoti.

Kyun ye example? Ye doosra sample hai. 10^18 `L` ke barabar hai, isliye usse upar nahi, aur humein round 3 chahiye. Par 10^27 store nahi ho sakta. Check `p <= L / a` hai `10^18 <= 10^9`, jo false hai, isliye hum bina nikaale jaante hain ki round 3 `L` se upar hai.

**Udaharan 3:** `10 1000` → `4`

10, 100, 1000, phir 10000.

Kyun ye example? `L` bilkul `a` ki ek power hai. Jo code `p >= L` par rukta hai wo 3 chhapta hai, par 1000, 1000 se **upar** nahi.

**Udaharan 4:** `999999995 1000000000000000000` → `3`

Kyun ye example? Yahan seedha guna sach me toot-ta hai. Teesri power lagbhag 10^27 hai. Java me wo ghoom kar ek aisa number banti hai jo sanyog se `L` se neeche hai, isliye seedha loop sochta hai ki round 3 abhi theek hai aur 4 chhapta hai.

**Observations.**

- `p` hamesha `a^k` hai. Loop ki har line ise sach rakhti hai.
- Loop condition ek step aage dekhti hai: "kya **agli** power abhi bhi `L` se upar nahi?".
- Loop ke baad agli power `L` se upar hai. Sirf 2 cases bachte hain: `p`, `L` se upar nahi (jawab `k + 1`), ya `p` pehle se upar hai (jawab `k`, jo sirf tab hota hai jab `a > L` aur `k = 1`).

### Brute force

Python me integers jitne chahiye utne bade ho jaate hain, isliye seedha loop sahi hai:

```text
READ a, L
k ← 1, p ← a
WHILE p ≤ L:
    p ← p * a
    k ← k + 1
PRINT k
```

Ye humara checker hai. Ye chhota aur saaf hai, aur Python me kabhi overflow nahi hota. Yahi code C++ ya Java me aakhri guna par toot-ta hai, jaisa Udaharan 4 dikhata hai.

### Optimal

```text
READ a, L
k ← 1
p ← a                      (p is a^k)
WHILE p ≤ L / a:           (same as p * a ≤ L, but safe)
    p ← p * a
    k ← k + 1
IF p ≤ L:
    k ← k + 1              (the next power is the first above L)
PRINT k
```

Loop ke andar `p * a` zyaada se zyaada `L` hai, isliye zyaada se zyaada 10^18 hai aur hamesha fit hota hai. Loop ke 3 hisse: start `k ← 1, p ← a` hai, condition `p ≤ L / a` hai, aur change `p ← p * a` ke saath `k ← k + 1` hai.

**Ek galat mod: bas guna karo.** `while (p <= L) { p = p * a; k++; }` chhote numbers par chalta hai. Par `10 1000000000000000000` par power 10^19, 2^63 - 1 se aage jaakar negative number me ghoom jaati hai. Negative number `<= L` hai, isliye loop chalta rehta hai aur 19 ki jagah 20 chhapta hai. `1000000000 1000000000000000000` par ghoomi hui value 0 tak ban jaati hai, aur 0 guna kuch bhi 0 hai, isliye loop kabhi khatam nahi hota.

**Ek aur galat mod: `>=`.** `while (p < L)` us pehli power par rukta hai jo **kam se kam** `L` hai. Jab bhi `L` bilkul ek power ho, jaise `2 8`, ye 1 round pehle hai.

**Teesra galat mod: `k` 0 se.** Agar `k` guna ginta hai, to wo power se 1 kam hai, kyunki `p` `a^1` se shuru hota hai, `a^0` se nahi.

> **Note:** C, C++ aur Java me overflow chupchaap hota hai. Koi error nahi aata. Isliye jab koi value limit se aage badh sakti ho, to step lene se **pehle** use test karo: `p * a` se pehle `p <= L / a`, `x + y` se pehle `x <= LIMIT - y`.

## Code likho

Submit karne se pehle ye check karo:

- Kya `a`, `L` aur `p` sab `long long` / `long` (ya JavaScript me `BigInt`) hain?
- Kya tum `k = 1` aur `p = a` se shuru karte ho?
- Kya loop condition `p <= L / a` hai, bina kisi guna ke?
- Loop ke andar, kya tum `p = p * a` aur `k++` saath karte ho?
- Loop ke baad, kya tum `k` me 1 sirf tab jodte ho jab `p <= L`?
- Kya tum sirf `k` chhapte ho?

[[code-tabs]]

JavaScript me `BigInt` values par `L / a` bhi fraction gira deta hai, isliye wahi check chalta hai.

## Jaancho aur seekho

Chalo pehle sample `3 100` par code ka dry run karte hain. Yahan `L / a` hai `100 / 3 = 33`.

[[visual:first-power-over-limit-dry-run]]

| Round | p pehle | p ≤ 33? | p baad | k |
|---|---|---|---|---|
| start | – | – | 3 | 1 |
| 1 | 3 | haan | 9 | 2 |
| 2 | 9 | haan | 27 | 3 |
| 3 | 27 | haan | 81 | 4 |
| check | 81 | nahi | 81 | 4 |
| baad | 81 ≤ 100 | – | – | 5 |

Loop `p = 81` par rukta hai. 81, 100 se upar nahi, isliye `k` 5 ho jaata hai, aur `5` chhapta hai.

**Time complexity (samay) kya hai?** O(answer), jo zyaada se zyaada 60 rounds hai, kyunki power har round kam se kam double hoti hai. Ye O(log L) hai.

**Space complexity kya hai?** O(1): `a`, `L`, `p` aur `k`.

**Dilchasp observations.**

- 2^63 - 1 hai 9223372036854775807. 10^9 aur 10^18 tak ke 2 numbers ka koi bhi guna isse aage ja sakta hai, isliye bade `a` wale zyaadatar inputs ke liye check zaroori hai.
- Yahi "check ke liye divide, phir guna" idea factorials, compound interest aur guna se badhne wale har loop ki raksha karta hai.

**Aam galtiyan.**

- Seedha guna, jo end ke paas overflow hota hai aur galat `k` ya kabhi na khatam hone wala loop deta hai.
- `p > L` ki jagah `p >= L`, jo galat hai jab `L`, `a` ki power ho.
- `k` 0 se shuru.
- Aakhri `if` bhool jaana, jo zyaadatar cases me 1 round kam chhapta hai.
- `L` ke liye `int`, jo 10^18 rakh hi nahi sakta.

> **Note:** Overflow wale code ko jaan-boojh kar sabse badi values se test karo: yahan `10 1000000000000000000` aur `999999995 1000000000000000000`. Chhote tests kabhi overflow nahi dikhayenge.

**Related problems.** `fibonacci-mod` apni values ko remainder se chhota rakhta hai; yahan hum unhe jaldi rukkar chhota rakhte hain. `digital-root-rounds` ek aur loop hai jo tab tak chalta hai jab tak value ek line paar na kare, wahan upar se neeche.

**Interview follow-up.** Sabse bada `k` dhoondho jisme `a^k <= L`, yaani base `a` me `L` ka poore number wala logarithm. Ye is problem ka jawab minus 1 hai. `L < a` par dhyan do: tab koi power fit nahi hoti, aur jawab 0 hai.

**`p = a^k` rakho, sirf `p <= L / a` tak chadho, `p <= L` ho to 1 round aur jodo, aur kabhi kisi guna ko 64-bit limit paar mat karne do.**
