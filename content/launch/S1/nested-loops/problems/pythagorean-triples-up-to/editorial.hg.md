## Samasya

**Shakeel ki sabse lambi lakdi `n` units ki hai (1 ≤ n ≤ 1000). Poori lambaiyon ke wo triples `a < b < c ≤ n` gino jinme `a × a + b × b = c × c` ho, jaise 3, 4, 5. `a` aur `b` par loop chalao, aur `c` ko teesre loop ke bina tay karo.**

```text
Input:  13
Output: 3
```

Ye problem chapter ke 3 ideas ek saath laati hai: triangle loop `b = a + 1`, ek `break` jo sirf andar wala loop chhodta hai, aur kaam ginkar use O(n³) ki jagah O(n²) par rakhna.

## Samasya samjho

**Input.** 1 poora number `n`, aapke liye pehle se padha hua.

- Kya `(4, 3, 5)` naya triple hai? **Nahi.** Ye wahi 3 lakdiyan hain. Hum `a < b` rakhte hain taaki har triple ek baar gina jaaye.
- Kya `(3, 4, 5)` aur `(6, 8, 10)` ek hain? **Nahi.** Lambaiyan alag hain, to ye 2 triples hain.
- Kya `a = b` ho sakta hai? **Nahi.** Tab `c × c = 2 × a × a`, aur ye kabhi perfect square nahi hota. To `a < b` se kuch nahi chhootta.
- Kya `c` zyada se zyada `n` hona chahiye? **Haan.** `9, 12, 15` asli triple hai, par `n = 13` ke liye 15 ki lakdi bahut lambi hai.
- Numbers kitne bade hote hain? `a × a + b × b ≤ 2 × 10^6`, to `int` theek hai.

**Output.** Ek number: ginti.

> **Note:** `c ≤ n` wahi hai jo `c × c ≤ n × n`, kyunki dono taraf positive hain. To hum `c` dhoondhne se pehle hi `s = a × a + b × b` ko `n × n` se test kar sakte hain.

## Hal tak pahuncho

Jab `a` aur `b` tay ho gaye, to `c` choice nahi hai: use `a × a + b × b` ka square root hi hona hai. To humein sirf 2 loops chahiye, saath me ek test "kya ye perfect square hai?".

**Udaharan 1:** `5` → `1`

Kyun ye example? Ye pehla sample hai. Sirf `3, 4` se square banta hai, 25. `3, 5` jaisi jodiyan 34 deti hain, jo 25 se aage hai, to andar wala loop wahin ruk sakta hai.

**Udaharan 2:** `13` → `3`

Kyun ye example? Ye doosra sample hai. Isme `(3, 4, 5)`, uska double `(6, 8, 10)`, aur ek naya shape `(5, 12, 13)` hai. Jodi `9, 12` se 225 = 15 × 15 banta hai, par 15 > 13, to `c ≤ n` check ke bina program 4 chhapta hai.

**Udaharan 3:** `4` → `0`

Kyun ye example? Sabse chhote triple ko 5 ki lakdi chahiye. 5 se chhote kisi bhi `n` ke liye jawab 0 hai, aur use phir bhi chhapna hai.

**Udaharan 4:** `25` → `8`

Kyun ye example? 25, 2 triples ki lambi bhuja hai, `(7, 24, 25)` aur `(15, 20, 25)`. Iski jodi `7, 24` me `b = 24` hai, `n` ke kareeb, to ye check karta hai ki andar wala loop `<=` ke saath kaafi door jaaye.

| n | Triples | Ginti |
|---|---|---|
| 5 | 3 4 5 | 1 |
| 13 | 3 4 5, 6 8 10, 5 12 13 | 3 |
| 4 | koi nahi | 0 |
| 25 | 3 4 5, 6 8 10, 5 12 13, 9 12 15, 8 15 17, 12 16 20, 7 24 25, 15 20 25 | 8 |

**Observations.**

- Tay `a` ke liye `s`, `b` ke saath badhta hai. Jaise hi `s > n × n`, har agla `b` bhi bahut bada hai.
- Triple ka har multiple bhi triple hai: kisi bhi `k` ke liye `(3k, 4k, 5k)`.
- Jawab `n` se thoda tez badhta hai: 100 ke liye 52, 1000 ke liye 881.

### Brute force

3 loops se 3 lambaiyan try karo aur equation seedha check karo.

```text
READ n
count ← 0
FOR a FROM 1 TO n:
    FOR b FROM a + 1 TO n:
        FOR c FROM b + 1 TO n:
            IF a × a + b × b = c × c THEN count ← count + 1
PRINT count
```

Isme square roots nahi hain aur is par bharosa aasaan hai. Par kaam gino: 3 loops lagbhag `n × n × n / 6` triples dekhte hain, `n = 1000` ke liye 1.7 × 10^8 ke kareeb. C++ me shayad pass ho jaaye; Python me ye bahut zyada dheema hai.

### Optimal

```text
READ n
count ← 0
FOR a FROM 1 TO n:
    FOR b FROM a + 1 TO n:
        s ← a × a + b × b
        IF s > n × n THEN BREAK            (leaves only the b loop; next a)
        c ← whole part of sqrt(s)
        WHILE c × c > s: c ← c - 1         (fix a value 1 too big)
        WHILE (c + 1) × (c + 1) ≤ s: c ← c + 1   (fix a value 1 too small)
        IF c × c = s THEN count ← count + 1
PRINT count
```

`break` safe hai kyunki `s`, `b` ke saath sirf badhta hai. Ye hamare liye `c ≤ n` check bhi kar deta hai. `break` ke baad bahar wala loop agle `a` ke saath chalta rehta hai: `break` sirf usi loop ko chhodta hai jisme wo hai.

**Ek galat mod: `b` 1 se.** Agar `b` 1 se chale, to har triple `(3, 4, 5)` ki tarah aur phir `(4, 3, 5)` ki tarah aata hai. Ginti dugni ho jaati hai. `b` ko `a + 1` se shuru karna ek hi kram rakhta hai.

**Ek aur galat mod: `n` se compare karna.** `c ≤ n` badalkar `s ≤ n × n` banta hai, `s ≤ n` nahi. `s > n` likhne se andar wala loop lagbhag turant ruk jaata hai aur ginti 0 ya bahut chhoti aati hai.

> **Note:** `sqrt` decimals ke saath kaam karta hai, aur decimal asli root se zara sa neeche aa sakta hai, jaise 5 ke liye 4.9999999. Use `int` banane par 4 milega. 2 chhote `while` loops `c` ko bilkul sahi poore root par le aate hain, to test `c × c == s` safe hai.

## Code likho

Submit karne se pehle ye check karo:

- Kya `b`, `a + 1` se shuru hota hai?
- Kya break test `s > n * n` hai, `n * n` ke saath?
- Kya `sqrt` ke baad, test `c * c == s` se pehle, `c` theek kiya jaata hai?
- Kya `count` ek baar 0 set hota hai aur ek baar chhapta hai?
- Kya `5` aur `13` par 1 aur 3 chhapta hai?

[[code-tabs]]

## Jaancho aur seekho

Chalo pehle sample `5` par code ka dry run karte hain, jahan `n × n = 25`.

[[visual:triples-dry-run]]

| a | Try kiye b | s values | Kya hota hai |
|---|---|---|---|
| 1 | 2, 3, 4, 5 | 5, 10, 17, 26 | koi square nahi; 26 > 25, break |
| 2 | 3, 4, 5 | 13, 20, 29 | koi square nahi; 29 > 25, break |
| 3 | 4, 5 | 25, 34 | 25 = 5 × 5, count = 1; 34 > 25, break |
| 4 | 5 | 41 | 41 > 25, break |
| 5 | kuch nahi | koi nahi | andar wala loop chalta hi nahi |

Program 1 chhapta hai.

**Time complexity (samay) kya hai?** 2 loops zyada se zyada `n × (n − 1) / 2` jodiyan dekhte hain, aur `break` use `n = 1000` ke liye 5 × 10^5 se kam kar deta hai. Har jodi ka kharcha kuch steps hai, to kul O(n²) hai. 3 loops wala brute force O(n³) hai.

**Space complexity kya hai?** O(1).

**Dilchasp observations.**

- Jis triple ke 3 numbers ka koi common factor nahi, jaise `(3, 4, 5)` ya `(5, 12, 13)`, wo "base" shape hai. Baaki sab uske multiples hain.
- Har triple me `a` aur `b` me se ek even hota hai.

**Aam galtiyan.**

- `b` 1 se, jo har triple 2 baar ginta hai.
- `c ≤ n` check nahi, jo `n = 13` ke liye `(9, 12, 15)` jaise triples gin leta hai.
- `s` ko `n × n` ki jagah `n` se compare karna.
- Fix-up ke bina `sqrt`, jo square ko 1 se chook sakta hai.

> **Note:** 3 unknowns wali counting problems me poochho ki kaunsa baaki 2 se tay hota hai. Yahan `c`, `a` aur `b` se tay hai, to teesra loop sirf wo cheez dhoondh raha hai jo aap nikaal sakte ho.

**Related problems.** `list-all-pairs` akela wahi triangle loop hai. `two-coin-ways` bhi aakhri number ki khoj ko seedhe check se badalta hai.

**Interview follow-up.** Triples ginne ki jagah unhe `c` se sorted chhapna ho to? Bahar `c` ko 5 se `n` tak chalao. Andar `a` ko 1 se tab tak chalao jab tak `2 × a × a < c × c`, aur check karo ki `c × c − a × a` perfect square `b × b` hai ya nahi. Ye bhi 2 loops hain, kul O(n²), aur triples `c` se sorted aate hain.

**`a` aur `b = a + 1 .. n` par loop chalao, jaise hi `a × a + b × b > n × n` ho andar wale loop se break karo, aur jodi tab gino jab theek kiya hua poora square root `c`, `c × c = s` de.**
