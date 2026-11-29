## Samasya

**Har line `b e m` ke liye, jahan `b` aur `e` `10^18` tak aur `m` `10^9` tak hain, `b^e mod m` print karo, ek recursive fast power `fastPow(b, e, m)` se jo `b^(e/2)` ek baar nikaalta hai aur use square karta hai.**

```text
Input          Output
2              24
2 10 1000      0
7 5 1
```

`2^10 = 1024`, aur `1024 mod 1000 = 24`. Har number 1 se divide karne par remainder 0 chhodta hai, to `7^5 mod 1 = 0`.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Power wali problem me exponent ka size sab kuch tay karta hai. "Kya `e` 5000 tak hai ya `10^18` tak?" ek loop aur ek bilkul alag idea ke beech ka farq hai.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `t` **lines** milti hain, har ek me teen numbers `b`, `e` aur `m`.
- Har line ke liye hum **ek remainder** print karte hain, `0` se `m - 1` tak.
- `b` aur `e` **`10^18` jitne bade** ho sakte hain. Ye zaroori hai: isse har wo tareeka bahar ho jaata hai jo `e` kadam leta hai.
- `m` **1** jitna chhota ho sakta hai.
- Hume `fastPow(b, e, m)` **recursively** likhna hai, aur ise har call me `e` ko **aadha** karna hai.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain:

```cpp
long long fastPow(long long b, long long e, long long m) {
    // base case: e == 0
    // recursive case: half = fastPow(b, e / 2, m), once
    //                 square it, and one more b if e is odd
}
```

Andar ka code abhi nahi pata. Par ye pata hai ki andar kya jaata hai (teen numbers), bahar kya aata hai (`m` se chhota ek remainder), aur ye ki gehraai chhoti honi chahiye, lagbhag `e` ke bits jitni.

### `e` ke baare me sawaal

- Kya `e` 0 ho sakta hai? **Haan.** Tab `b^e = 1`.
- `e` kitna bada ho sakta hai? **`10^18` tak.** `10^18` kadam ka loop, ek second me ek billion kadam ki speed se, 30 saal se zyada leta hai.
- Kya `e / 2` integer division hai? **Haan.** `e = 5` ke liye `e / 2 = 2`, aur ek factor bach jaata hai.

### `b` ke baare me sawaal

- Kya `b` 0 ho sakta hai? **Haan.** `e ≥ 1` ke liye `0^e = 0`, aur yahan `0^0` ko 1 maana jaata hai.
- Kya `b` `m` se bada ho sakta hai? **Haan, bahut bada:** `b` `10^18` tak, `m` `10^9` tak.
- Kya `b` negative ho sakta hai? **Nahi.** `0 ≤ b`. (Pichhli problem ne negative bases sambhale the.)

### `m` ke baare me sawaal

- Kya `m` 1 ho sakta hai? **Haan.** Tab har remainder 0 hai, `b^0 mod 1` bhi.
- `m` kitna bada ho sakta hai? **`10^9` tak.** Ye hamesha prime nahi hota, aur hona zaroori bhi nahi.

### Products ke baare me sawaal

- Kya `half · half` 64 bits me aata hai? `half` ek remainder hai, to `half < m ≤ 10^9`, aur `half · half < 10^18`. **Haan.**
- Kya `result · b` aata hai? **Sirf tab jab `b` pehle reduce ho.** Agar `b` `10^18` hi rahe, to `result · b` `10^27` tak pahunch sakta hai. Isliye hum pehli call se pehle ek baar `b % m` nikaalte hain.

> **Note:** 64-bit signed number lagbhag `9.2 · 10^18` tak rakhta hai. `10^9` se chhote do factors hamesha surakshit hain. `10^18` ka ek factor aur `10^9` ka ek factor kabhi surakshit nahi. Multiply karne se pehle har factor ko `m` se neeche laana hi is problem ka poora overflow niyam hai.

### Output ke baare me sawaal

- Har input line ke liye ek line, usi kram me.
- Jawab hamesha `0` se `m - 1` tak hai. Kyunki `b ≥ 0`, koi remainder kabhi negative nahi hota, to pichhli problem wale `+ m` fix ki zaroorat nahi.
- Kya hamesha jawab hota hai? **Haan.** Har `b^e` ka remainder hota hai, `0^0` ka bhi, jo 1 maana jaata hai.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
2 10 1000   ->  24
```

**Kyun ye example?** Ye haath se jaanchne laayak chhota hai (`2^10 = 1024`), aur remainder khud number nahi hai, to hum `% m` ko kaam karte dekhte hain. Exponent 10 even hai, phir 5 odd: recursion ke dono case aate hain.

```text
7 5 1       ->  0
```

**Kyun ye example?** Ye `m = 1` jaanchta hai. Har jawab 0 hona chahiye, aur base case ko bhi `1 % 1 = 0` lautana chahiye, 1 nahi.

```text
2 5 1000    ->  32
```

**Kyun ye example?** Odd exponent. `5 / 2 = 2`, aur `(2^2)^2 = 16`, jo `2^5` nahi hai. Chhoota hua factor 2 wapas aana chahiye. Ye example akela hi "odd case bhool gaye" wali galti pakad leta hai.

```text
1000000000000000000 1000000000000000000 999999937   ->  202779993
```

**Kyun ye example?** Sabse bade `b` aur `e`. Yahan `e` kadam wala tareeka kabhi khatam nahi hota, aur jo `b` reduce nahi hua wo overflow karta hai.

Hum pehla example, `2 10 1000`, haath se chalayenge, aur phir `7 5 1` dekhenge.

Kuch observations:

- `e = 10^18` hone par `b^e` me rakhne ke liye bahut zyada digits hain. Hum hamesha sirf **remainders** rakh sakte hain, asli power kabhi nahi.
- Product ka remainder sirf factors ke remainders par depend karta hai: `(x · y) mod m = ((x mod m) · (y mod m)) mod m`. To hum har multiply ke baad `% m` le sakte hain.
- Jo bhi tareeka `e` kadam leta hai wo bahut dheema hai. Hume lagbhag `log2(e)` kadam chahiye, lagbhag 60.

### Brute force

Sabse seedha idea jawab me `b` ko `e` baar multiply karta hai:

```python
result = 1 % m
for _ in range(e):
    result = result * b % m
```

Pichhli problem ka plain recursion, `powMod(b, e) = b · powMod(b, e - 1)`, wahi idea hai, bas loop calls ban gaya. Dono sahi hain. Dono `e` kadam lete hain: `e = 5000` ke liye theek, `e = 10^18` ke liye bekaar. Yahan recursion aur bhi bura hai, kyunki wo `10^18` calls gehra bhi hota.

Brute force sirf ek baat use karta hai: `b^e = b · b^(e - 1)`. Ye ek baar me ek factor utaarta hai. Tez jaane ke liye hume ek saath **aadhe** factors utaarne ka tareeka chahiye.

### Optimal

`2^10` ko dekho. Ye `2 · 2 · 2 · 2 · 2 · 2 · 2 · 2 · 2 · 2` hai. Das factors ko paanch-paanch ke do barabar groups me baanto:

```text
2^10 = (2 · 2 · 2 · 2 · 2) · (2 · 2 · 2 · 2 · 2) = 2^5 · 2^5 = (2^5)²
```

To agar hume `2^5 = 32` pata hai, to ek multiply se `2^10 = 32 · 32 = 1024` mil jaata hai. Ab `2^5`: paanch factors do barabar groups me nahi bant'te. Do-do ke do groups, aur ek factor bacha:

```text
2^5 = (2 · 2) · (2 · 2) · 2 = (2^2)² · 2
```

Isse key insight milti hai, integer division `e / 2` ke saath:

- **Agar `e` even hai:** `b^e = (b^(e/2))²`.
- **Agar `e` odd hai:** `b^e = (b^(e/2))² · b`.

Har kadam `e` ko **aadha** karta hai. `10^18` se aadha karte-karte lagbhag 60 kadam me 0 aa jaata hai. Ye raha recursion, har product ke baad `% m` ke saath:

```python
def fast_pow(b, e, m):
    if e == 0:
        return 1 % m
    half = fast_pow(b, e // 2, m)
    result = half * half % m
    if e % 2 == 1:
        result = result * b % m
    return result
```

**Base case** `e == 0` hai: `b^0 = 1`, jise `1 % m` likhte hain taaki `m = 1` par 0 aaye. **Recursive case** `e // 2` par **ek** call karta hai, jawab `half` me rakhta hai, use square karta hai, aur jab `e` odd ho to extra factor `b` jodta hai.

**Leap of faith** hamesha jaisa hai: hum bharosa karte hain ki `fast_pow(b, e // 2, m)` `b^(e // 2) mod m` lautata hai, aur bas ye jaanchte hain ki ek kadam use `b^e mod m` me badal deta hai. Upar ke do formulas theek yahi jaanch hain.

Chalo ise `2 10 1000` par haath se chalate hain, pehli call se shuru karke. Neeche jaate waqt `e` aadha hota hai: 10, 5, 2, 1, 0.

```text
fastPow(2, 10) waits for fastPow(2, 5)      half = 32: 32·32 % 1000 = 24, e even   returns 24
  fastPow(2, 5) waits for fastPow(2, 2)     half = 4:  4·4 = 16, e odd, 16·2 = 32   returns 32
    fastPow(2, 2) waits for fastPow(2, 1)   half = 2:  2·2 = 4, e even              returns 4
      fastPow(2, 1) waits for fastPow(2, 0) half = 1:  1·1 = 1, e odd, 1·2 = 2      returns 2
        fastPow(2, 0): base case            1 % 1000 = 1                            returns 1
```

- `fastPow(2, 0)` base case hai aur 1 lautata hai.
- `fastPow(2, 1)`: `half = 1`, `1 · 1 = 1`, aur `e = 1` odd hai, to `1 · 2 = 2`. Sach me `2^1 = 2`.
- `fastPow(2, 2)`: `half = 2`, `2 · 2 = 4`, `e` even. `2^2 = 4`.
- `fastPow(2, 5)`: `half = 4`, `4 · 4 = 16`, `e` odd, `16 · 2 = 32`. `2^5 = 32`.
- `fastPow(2, 10)`: `half = 32`, `32 · 32 = 1024`, aur `1024 % 1000 = 24`. Hum 24 print karte hain.

Das multiply ki jagah paanch calls. `e = 10^18` ke liye `10^18` ki jagah 61 calls.

Ab `7 5 1`. Pehle `b = 7 % 1 = 0`. Base case `1 % 1 = 0` lautata hai, aur uske upar ka har frame 0 ko square karta hai aur 0 se multiply karta hai, to har frame 0 lautata hai. Hum 0 print karte hain. Base case `return 1` ke saath bhi yahan upar ke frames 0 hi dete, kyunki `e = 5 > 0`. Par line `5 0 1` 1 print karti: wahan base case khud jawab hai, aur use `1 % m` hona chahiye.

> **Note:** Exponent `e = 10^18` me 60 binary digits hain. Har call `e` ka aakhri binary digit hata deti hai (`e / 2` yahi karta hai), aur odd check usi digit ko dekhta hai. To gehraai `e` ke bits ki ginti hai, plus `e = 0` ke liye ek call: zyada se zyada 61.

Ek galat raasta jo dekhna chahiye: formula kehta hai `b^e = b^(e/2) · b^(e/2)`, to ek natural pehla version ise bilkul waise hi likhta hai:

```python
result = fast_pow(b, e // 2, m) * fast_pow(b, e // 2, m) % m
```

Ye sahi jawab deta hai, aur chhote tests par theek lagta hai. **Par ye bilkul bhi tez nahi hai.** Kuch exponents ke liye calls gino:

```text
e            calls with half saved    calls with two calls per level
10           5                        31
1000         11                       2047
10^9         31                       about 2.1 · 10^9
10^18        61                       about 2.3 · 10^18
```

Ab har call **do** calls karti hai, wo chaar karti hain, phir aath. Gehraai abhi bhi lagbhag 60 hai, par har level par calls dugni hoti hain, to kul `2^depth - 1` hai, base case wale level ko gehraai me ginte hue: `2e` aur `4e` calls ke beech. `2^10` ke liye 5 ki jagah 31 calls. `e = 10^9` ke liye lagbhag do billion calls. Hum wapas brute force par aa gaye, bas aur dheeme. **Seekh: jab ek hi call do baar dikhe, use ek baar nikaalo aur variable me rakho. Fast power ki poori speed `half` ke ek baar nikalne se aati hai.**

Doosra galat raasta: odd case bhool jaana aur hamesha `half · half` lautana. Even `e` ke liye ye sahi hai, to `2^10` kismat se sahi bhi aa sakta hai. Par `2^5` `(2^2)^2 = 16` ban jaata hai. **Seekh: integer division ek remainder phenk deta hai. Jab bhi 2 se divide karo, poochho ki bacha hua 1 kahan jaata hai.**

Tulna ke liye, ye raha fast power ka **loop version**. Ye `e` ke bits right se padhta hai, har kadam par `b` ko square karta hai:

```python
result = 1 % m
while e > 0:
    if e % 2 == 1:
        result = result * b % m
    b = b * b % m
    e //= 2
```

Ye wahi `log2(e)` kaam `O(1)` space me karta hai. Contest code me tum aksar yahi roop dekhoge, aur ise ek baar `2^10` par haath se chalana faayde ka hai: 10 ke bits `1010` hain, to `result` `2^2` aur `2^8` uthata hai, aur `4 · 256 = 1024`. Recursive roop ko sahi saabit karna aasan hai, kyunki wo bas do formulas hain; loop me thoda zyada sochna padta hai. Sirf 61 ki gehraai ke saath recursion har language me poori tarah surakshit hai.

Chalo jo mila uska recap karte hain:

1. Even `e` ke liye `b^e = (b^(e/2))²`, aur odd `e` ke liye `(b^(e/2))² · b`. Har call `e` ko aadha karti hai, to gehraai lagbhag 61 hai.
2. `half` **ek baar** nikalna chahiye. Har level par do calls kul kaam ko wapas `2e` se zyada par le aati hain.
3. Multiply se pehle har factor `m` se neeche hona chahiye: shuru me ek baar `b` reduce karo, aur har product ke baad `% m` lo. Tab kuch bhi `10^18` ke paar nahi jaata.
4. Base case `1 % m` hai, taaki `m = 1` par 0 aaye.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya pehli call se **pehle** `b` ko `b % m` se reduce kiya? Haan, to har factor `m` se neeche hai.
- Kya base case `1 % m` lautata hai, 1 nahi? Haan, to `m = 1` par 0 aata hai.
- Kya recursive call **ek baar** hoti hai, `half` me rakhi hui? Haan.
- Kya **har** product, `half · half` aur `result · b`, ke baad `% m` liya? Haan.
- Kya odd case `e % 2 == 1` se sambhala? Haan.
- Kya saari values 64-bit (`long long` / `long`) hain? Haan; `e` khud `10^18` tak hai. JavaScript me chaaron values `BigInt` hain, kyunki `10^18` `2^53` se bahut upar hai.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam do formulas me aur `half` ko ek baar nikalne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko chalte dekhte hain: neeche jaate waqt `e` aadha hota hai, aur wapas aate waqt har frame `half` ko square karta hai, aur `e` odd ho to `b` jodta hai.

[[visual:fast-power-mod-dry-run]]

### Time complexity kya hai?

Har call `e` ko aadha karti hai, to ek line lagbhag `log2(e) + 2` calls karti hai, zyada se zyada 61, har ek `O(1)`. Time complexity har line ke liye `O(log e)` hai, aur kul `O(t · log e)`: `10^4` lines ke liye lagbhag 600,000 calls.

### Space complexity kya hai?

Call stack me 61 frames tak hote hain, to `O(log e)`. Ye bahut chhota hai; kisi language ko isse dikkat nahi. Loop version `O(1)` use karta hai.

### Dilchasp observations

- Fast power `e` size ki problem ko `O(1)` kaam ke saath `e / 2` size ki problem bana deta hai. Ye shakal, "aadha karo aur jodo", **divide and conquer** hai. Ye tumhe binary search aur merge sort me phir milegi.
- Fast power ki gehraai `e` ke bits ki ginti hai. Lesson ki "number in binary" problem ne wahi bits print kiye the; fast power unhe **use** karta hai.
- Half ko do baar bulane se gehraai nahi badalti, sirf calls ki ginti badalti hai. Gehraai aur kul kaam alag sawaal hain. Plain Fibonacci recursion me bhi yahi dikkat hai: chhoti gehraai, bahut bada tree.
- `% m` kisi bhi `m` ke liye chalta hai, prime ho ya nahi. Fast power kabhi divide nahi karta, sirf multiply karta hai.

### Aam galtiyan

- `fastPow(b, e / 2, m)` ko do baar bulana: sahi jawab, `2e` se zyada calls.
- Odd `e` ke liye extra `b` bhool jaana.
- Base case me `1 % m` ki jagah 1 lautana: `m = 1` aur `e = 0` par galat.
- `b` ko pehle reduce na karna: `result · b` 64 bits se overflow hota hai.
- `e` ke liye `int` lena: `10^18` usme nahi aata.
- `10^18` ko JavaScript ke normal number me padhna: wo round ho jaata hai.

### Hamare tests har galti kaise pakadte hain

- Do calls wala version kisi bhi bade `e` wali line se pakda jaata hai, jaise `2 10^18 999999937`: uska time khatam ho jaata hai.
- Odd factor bhoolna chhote odd exponents se pakda jaata hai, jaise `2 1 3`, jo tab 2 ki jagah 1 print karta hai.
- Base case `return 1` `5 0 1` jaisi lines se pakda jaata hai, jinhe 0 print karna chahiye.
- Reduce na hua `b` un lines se pakda jaata hai jinme `b` `10^18` ke paas hai aur `e` odd hai, jahan `result · b` overflow karta hai.

### Edge cases jo hamare tests jaanchte hain

`m = 1` aur `m > 1` ke saath `e = 0`, `0^0` aur `0^5`, bahut bade `b` aur `e` ke saath `m = 1`, 5, 7 aur 13 jaise odd exponents, `m` se bada `b`, `0` aur `m - 1` wale jawab, `e = 2^59 - 1` (har bit set) aur `e = 2^59`, `b = e = 10^18`, aur sabse badi values wali `10^4` lines.

### Interview follow-ups

- "`b^e mod m` nikaalo jab `m` `10^18` tak ho." Tab `half · half` `10^36` tak pahunch sakta hai. 128-bit product lo (C++ me `__int128`), ya baar-baar double karke multiply karo, wahi aadha karne wala idea multiplication par.
- "Prime `p` ke modulo `a` ka inverse nikaalo." Fermat's little theorem se ye `a^(p - 2) mod p` hai: ek fast power.
- "`n = 10^18` ke liye `n`-th Fibonacci number mod `m` nikaalo." Ek 2×2 matrix ki power `n` isi recursion se nikaalo; sirf multiplication badalta hai.

**Reflection naye idea ko purane se jodta hai: plain power recursion har call me ek factor utaarta tha; fast power ek baar nikaali hui value ko square karke aadhe factors utaar deta hai, aur wo ek bachaaya hua variable `10^18` kadmon ko 61 bana deta hai.**
