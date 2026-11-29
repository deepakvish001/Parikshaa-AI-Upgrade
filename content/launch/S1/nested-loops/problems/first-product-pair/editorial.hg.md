## Samasya

**Devika ke paas `t` tiles hain (1 ≤ t ≤ 10^8) aur use `a ≤ b ≤ n` (1 ≤ n ≤ 3000) ke saath poora rectangle `a × b = t` chahiye. Wo `a = 1, 2, ...` try karti hai aur, har `a` ke liye, `b = a, a + 1, ...`. Is kram me chalne wali pehli jodi chhapo, ya `NONE`. Search ko pehle hit par dono loops rokne hain.**

```text
Input:  6 12
Output: 2 6
```

Lesson ne chetaya tha ki `break` sirf usi loop ko chhodta hai jisme wo baitha hai. Ye problem usi chetavni par bani hai. Jodi andar wale loop ke andar milti hai, par bahar wale loop ko bhi rukna hai, aur ye sandesh bahar sirf ek flag le ja sakta hai.

## Samasya samjho

**Input.** 2 poore numbers `n` aur `t`, aapke liye pehle se padhe hue.

- "Pehli" ka matlab kya hai? Us kram me pehli jisme Devika try karti hai: sabse chhota `a` jiske liye koi `b` chale. `6 12` ke liye `2 6` aur `3 4` dono rectangles hain, par `a = 2`, `a = 3` se pehle aata hai.
- `b`, `a` se kyun shuru hota hai? Taaki `a ≤ b` rahe. Iske bina `4 3` bhi try hota, jo wahi rectangle ghuma hua hai.
- Jawab `NONE` kab hai? Jab koi `a ≤ b ≤ n` guna hokar `t` na de. Udaharan: `t`, `n × n` se zyada ho, ya `t` aisa prime ho jo `n` se bada hai, jaise `3 7`.
- Kya `a × b` overflow ho sakta hai? Nahi. `a` aur `b` zyada se zyada 3000 hain, to `a × b` zyada se zyada 9 × 10^6 hai.

**Output.** 1 line: `a b`, ya capital letters me `NONE`.

> **Note:** "Loop kram ki pehli jodi" ka matlab hai ki loop kram problem ka hissa hai. 2 loops ki jagah badalne se alag "pehli" jodi milti hai.

## Hal tak pahuncho

2 loops bilkul waise likho jaise Devika sizes try karti hai. Andar wale loop me `a × b == t` test karo. Mushkil hissa rukna hai.

**Udaharan 1:** `6 12` → `2 6`

Kyun ye example? Ye pehla sample hai, aur isme 2 chalne wali jodiyan hain. `a = 1` ke liye `b` ko 12 hona padega, jo bahut bada hai. `a = 2` ke liye `b = 6` chalta hai. Search ko yahin rukna hai, warna wo `3 4` tak chali jaayegi.

**Udaharan 2:** `3 7` → `NONE`

Kyun ye example? Ye doosra sample hai. Dono loops bina hit ke aakhir tak chalte hain, to flag false rehta hai aur hum `NONE` chhapte hain.

**Udaharan 3:** `12 12` → `1 12`

Kyun ye example? Isme 3 jodiyan hain: `1 12`, `2 6` aur `3 4`. Jo program sirf andar wala loop break karta hai, wo chalta rehta hai aur aakhri jodi `3 4` par khatam hota hai. Ulte loops wala program sabse chhota `b` pehle paata hai, jo bhi `3 4` hai.

**Udaharan 4:** `3000 9000000` → `3000 3000`

Kyun ye example? Akeli jodi bilkul aakhri try hone wali hai, to search saari 4.5 × 10^6 jodiyon se guzarti hai. Ye speed check karta hai.

| Input | Chalne wali jodiyan, loop kram me | Pehli jodi |
|---|---|---|
| 6 12 | 2 6, 3 4 | 2 6 |
| 3 7 | koi nahi | NONE |
| 12 12 | 1 12, 2 6, 3 4 | 1 12 |
| 7 49 | 7 7 | 7 7 |

**Observations.**

- Har `break` apne sabse paas wale loop ka hota hai. `b` loop ka `break`, `a` loop ko kuch nahi kehta.
- Flag hi wo tareeka hai jisse andar wala loop bahar wale loop ko batata hai "mil gaya". Wo andar set hota hai aur bahar check hota hai.
- Flag set hone ke baad saved jodi badalni nahi chahiye. Dono loops rokna bilkul yahi pakka karta hai.

### Brute force

Har jodi loop kram me try karo, aur pehle hit par dono loops roko. Problem yahi tareeka maangti hai. Zyada se zyada lagbhag 4.5 × 10^6 jodiyan try hoti hain, jo kaafi tez hai.

```text
READ n, t
found ← false
FOR a FROM 1 TO n:
    FOR b FROM a TO n:
        IF a × b = t THEN
            save a, b;  found ← true
            BREAK                          (leaves the b loop)
    IF found THEN BREAK                    (leaves the a loop)
IF found THEN PRINT a, b  ELSE PRINT "NONE"
```

### Optimal

Ek tay `a` ke liye `b` ki sirf 1 value chal sakti hai: `b = t / a`, aur wo bhi tab jab `a`, `t` ko divide kare. To andar wale loop ki zaroorat hi nahi.

```text
FOR a FROM 1 TO n:
    IF t MOD a = 0 AND a ≤ t / a ≤ n THEN
        PRINT a, t / a;  STOP
PRINT "NONE"
```

Ye O(n) hai. `6 12` ke liye: `a = 1` se `b = 12`, bahut bada; `a = 2` se `b = 6`, jo chalta hai. Ye 2-loop wale jawab ka achha check hai.

**Ek galat mod: sirf ek break.** Kai log andar wala `break` likhkar sochte hain ki search khatam. Aisa nahi hai. Bahar wala loop `a = 3` par jaata hai, `3 4` paata hai, aur saved jodi overwrite kar deta hai. `6 12` ke liye program `3 4` chhapta hai. Aur bura, agar save karne ki jagah andar wale loop me hi print karo, to har jodi chhap jaati hai, ek line me ek.

**Ek aur galat mod: loops ulte karna.** Bahar `b` aur andar `a` ke saath, pehla hit sabse chhote `b` wali jodi hai. `6 12` ke liye wo `3 4` hai. Dono loops wahi jodiyan dekhte hain, par alag kram me, to "pehli" ka matlab kuch aur ho jaata hai.

> **Note:** Andar wala loop band hote hi turant `if found: break` likho, bahar wale loop me kisi aur cheez se pehle. Tab hit ke baad kuch nahi chal sakta.

## Code likho

Submit karne se pehle ye check karo:

- Kya `found = false` ek baar, dono loops se pehle, set hai?
- Kya bahar wala loop `a` ko 1 se `n` tak, aur andar wala `b` ko `a` se `n` tak chalata hai?
- Hit par kya aap `a` aur `b` save karte ho, `found` set karte ho, aur `break` karte ho?
- Kya `if found: break` andar wale loop ke turant baad, bahar wale loop ke andar hai?
- Jab `found` ab bhi false ho, kya aap capital letters me `NONE` chhapte ho?
- Kya `6 12`, `3 7` aur `12 12` par `2 6`, `NONE` aur `1 12` chhapta hai?

Python me `break` ke baad loop variables apni aakhri values rakhte hain, par jodi ko `ra` aur `rb` me save karna code ko saaf banata hai aur har language me ek jaisa chalta hai.

[[code-tabs]]

## Jaancho aur seekho

Chalo pehle sample `6 12` par code ka dry run karte hain.

[[visual:first-product-dry-run]]

| a | Try kiye b | a × b | Hit? |
|---|---|---|---|
| 1 | 1 se 6 | 1 se 6 | nahi |
| 2 | 2, 3, 4, 5, 6 | 4, 6, 8, 10, 12 | haan, b = 6 par |
| 3 | try nahi hua | koi nahi | bahar ka break |

Program `2 6` chhapta hai.

**Time complexity (samay) kya hai?** Sabse bure case me jawab `NONE` ya aakhri jodi hai, aur har jodi `a ≤ b ≤ n` try hoti hai. Ye lagbhag `n × n / 2` jodiyan hain, yaani O(n²). `n = 3000` ke liye ye lagbhag 4.5 × 10^6 steps hain. 1-loop wala tareeka O(n) hai.

**Space complexity kya hai?** O(1): `n`, `t`, `a`, `b`, saved jodi aur flag.

**Dilchasp observations.**

- Agar `a = 1` chalta hai, to wahi hamesha jeetta hai: aisa bilkul tab hota hai jab `t ≤ n`.
- Pehli jodi wo "sabse lamba aur patla" rectangle hai jo fit hota hai. Ulte loops iski jagah "sabse square" wala paate hain.

**Aam galtiyan.**

- Sirf andar wala `break`, to agli jodi pehli ko overwrite kar deti hai.
- Andar wale loop me print karna, to kai lines nikalti hain.
- Loop kram ulta karna.
- `NONE` case bhoolna, jo kuch nahi chhapta ya `0 0` chhapta hai.

> **Note:** "Pehle par ruko" wale program ko test karne ke liye hamesha aisa input lo jisme kai jawab hon, jaise `12 12`. Sirf 1 jawab ho to chhoota hua `break` dikh hi nahi sakta.

**Related problems.** `goldbach-smallest-pair` bhi andar ke tests ke baad bahar wala loop rokta hai. `primes-count-trial` ulta case hai, jahan andar wale `break` ko sirf andar wala loop chhodna hai. `triplets-fixed-sum` pehli par rukne ki jagah har jodi ginta hai.

**Interview follow-up.** Iski jagah sabse square rectangle kaise chhapoge? `a` ko 1 se tab tak chalao jab tak `a × a ≤ t`, aur aakhri aisa `a` rakho jo `t` ko divide kare aur `t / a ≤ n` ho. Usme `a` aur `b` ka fark sabse kam hai. `12 12` ke liye ye `3 4` deta hai.

**Hit par flag set karo, andar wale loop se `break` karo, aur uske turant baad flag check karke bahar wale loop se bhi `break` karo.**
