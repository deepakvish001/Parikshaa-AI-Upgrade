## Samasya

**Tokens 1 se `n` tak hain (1 ≤ n ≤ 20000). Har wo pair `a < b ≤ n` chhapo jisme `a` ke proper divisors ka sum `b` ho aur `b` ke proper divisors ka sum `a` ho, har line me ek pair. Agar koi nahi hai, to `NONE` chhapo.**

```text
Input:  1500
Output: 220 284
        1184 1210
```

In numbers ko amicable pairs kehte hain. Inhe dhoondhne ke liye bahar wala loop har `a` par chalta hai. Uske andar ek loop `a` ke divisors jodta hai. Jab sum `b` ummeed wala lage, to doosra andar ka loop `b` ke divisors jodta hai. To ek bahar wale loop ke andar 2 loops hain.

## Samasya samjho

**Input.** Ek poora number `n`, aapke liye pehle se padha hua.

220 lo. Iske proper divisors 220 se chhote har divisor hain:

- 1, 2, 4, 5, 10, 11, 20, 22, 44, 55 aur 110. Inka sum 284 hai.
- 284 ke proper divisors 1, 2, 4, 71 aur 142 hain. Inka sum 220 hai.

To 220 aur 284 ek doosre ki taraf ishara karte hain. Yahi friendly pair hai.

- Kya `a` aur `b` ek hi ho sakte hain? **Nahi.** 6 ke proper divisors 1, 2 aur 3 hain, aur unka sum 6 hai. Isse 6 perfect number banta hai, pair nahi, kyunki pair ko 2 alag tokens chahiye.
- Agar `b`, `n` se bada ho to? Tab token `b` hai hi nahi, to ye pair nahi. `n = 250` ke liye 220 hai par 284 nahi.
- Kya 1 ke proper divisors hain? Nahi. Uska sum 0 hai, to wo kabhi pair shuru nahi karta. Isiliye `a` wala loop 2 se shuru ho sakta hai.

**Output.** Har pair ki ek line `a b`, chhota number pehle, pairs `a` ke badhte kram me. Agar koi line nahi chhapi, to `NONE` chhapo.

> **Note:** Dhyan na do to har pair 2 baar milta hai: ek baar 220 se (sum 284) aur ek baar 284 se (sum 220). Sirf `a < b` maanne se pehli baar rehti hai aur doosri hat jaati hai.

## Hal tak pahuncho

Ek number ka kaam divisor sum hai. 1 se `a − 1` tak har `d` try karna dheema hai. Lesson wala square-root trick tez hai: divisors jodiyon me aate hain. Agar `d`, `a` ko divide karta hai, to `a / d` bhi karta hai. In 2 me se ek zyada se zyada √a hai. To hum sirf wo `d` try karte hain jinme `d × d ≤ a`, aur har hit ek saath 2 divisors deta hai.

220 ke liye: `d = 2` se 2 aur 110, `d = 4` se 4 aur 55, `d = 5` se 5 aur 44, `d = 10` se 10 aur 22, `d = 11` se 11 aur 20. 1 jodo, aur sum 284 hai. Loop `d = 14` par rukta hai, kyunki `15 × 15 = 225`, 220 se zyada hai.

**Udaharan 1:** `1500` → `220 284` aur `1184 1210`

Kyun ye example? Ye pehla sample hai. Isme 2 pairs hain, to dikhta hai ki program pehle pair ke baad bhi chalta rehta hai, aur kram `a` se hai.

**Udaharan 2:** `250` → `NONE`

Kyun ye example? Ye doosra sample hai. 220 ek token hai aur uska sum 284 hai, par 284, `n` ke aage hai. Jo program `b <= n` bhool jaata hai, wo yahan `220 284` chhapta hai.

**Udaharan 3:** `500` → `220 284`

Kyun ye example? Numbers 6, 28 aur 496 perfect hain, aur ye 3 numbers 500 tak hain. `a <= b` wala program `6 6`, `28 28` aur `496 496` extra lines chhapta hai.

**Udaharan 4:** `36` → `NONE`

Kyun ye example? 36 ek square hai, to `d = 6` divisor 6 sirf ek baar deta hai. Use 2 baar jodne se sum 55 ki jagah 61 aata. Yahan isse nakli pair nahi banta, par divisor loop ki ye classic chook hai.

| a | Proper divisor sum b | Test hua? | b ka divisor sum | Pair? |
|---|---|---|---|---|
| 6 | 6 | nahi, b = a | - | nahi |
| 12 | 16 | haan | 15 | nahi |
| 220 | 284 | haan | 220 | haan |
| 284 | 220 | nahi, b < a | - | pehle mil chuka |

**Observations.**

- Zyada tar `a` test bhi nahi hote, kyunki unka sum `a` se chhota hai. Sirf 12, 18 aur 20 jaise abundant numbers `b > a` dete hain.
- Partner check sirf unke liye chalta hai, to doosra andar ka loop kam kharcha karta hai.
- 20000 tak bilkul 8 pairs hain, aakhri 17296 18416 hai.

### Brute force

Saare divisor sums ek saath ek list me banao. 1 se `n / 2` tak har `d` ke liye, `d` ko har multiple `2d`, `3d` aur aage ke sum me jodo. Phir har `a` ke liye list se `b` padho aur check karo ki `b` ka sum `a` hai.

```text
READ n
s ← a list of n + 1 zeros
FOR d FROM 1 TO n / 2:
    FOR m FROM 2d TO n STEP d:
        s[m] ← s[m] + d
FOR a FROM 1 TO n:
    b ← s[a]
    IF a < b AND b ≤ n AND s[b] = a THEN PRINT a, b
IF nothing was printed THEN PRINT NONE
```

Ye achha check hai, kyunki ye divisors doosri taraf se dhoondhta hai: har `d` apne multiples par jaata hai, bina square root aur bina `a / d` ke. Par isme `n + 1` numbers ki list chahiye, jo arrays chapter ka kaam hai.

### Optimal

```text
READ n
found ← 0
FOR a FROM 2 TO n:
    sa ← 1
    FOR d FROM 2 WHILE d × d ≤ a:
        IF a MOD d = 0 THEN
            sa ← sa + d
            IF d ≠ a / d THEN sa ← sa + a / d
    b ← sa
    IF a < b AND b ≤ n THEN
        sb ← the same divisor sum for b
        IF sb = a THEN PRINT a, b and found ← found + 1
IF found = 0 THEN PRINT NONE
```

`sa` aur `sb` dono har number ke liye bahar wale loop ke andar phir se 1 se shuru hote hain. Pichhle `a` ka bacha hua sum galat hoga.

**Ek galat mod: `a <= b`.** Ye bekhatar lagta hai, kyunki `a = b` kam hi hota hai. Par har perfect number paas ho jaata hai: 6 ka sum 6 hai, aur 6 ka sum phir 6. Output me `6 6` aur `28 28` jaisi lines aa jaati hain.

**Ek aur galat mod: `b <= n` bhool jaana.** Partner test bade `b` ke saath bhi chalta hai, to code `n = 250` ke liye bhi 220 aur 284 dhoondh leta hai. Pair asli hai, par token 284 club me nahi hai.

> **Note:** Guard `d != a / d` sirf squares ke liye maayne rakhta hai. 36 ke liye `d = 6` aur `36 / 6 = 6` ek hi divisor hain. Guard ke bina wo 2 baar judta hai.

## Code likho

Submit karne se pehle ye check karo:

- Kya `a` 2 se `n` tak jaata hai, `<=` ke saath?
- Kya `sa` bahar wale loop ke andar, har naye `a` ke liye, 1 set hota hai?
- Kya divisor loop `d * d <= a` use karta hai, `<=` ke saath?
- Kya doosra divisor `a / d` sirf tab judta hai jab wo `d` ke barabar na ho?
- Kya test `a < b && b <= n` hai, baayein taraf strict `<` ke saath?
- Kya `NONE` sirf tab chhapta hai jab koi pair na chhapa ho?
- Kya `1500`, `250` aur `500` par 2 pairs, `NONE` aur `220 284` chhapte hain?

[[code-tabs]]

## Jaancho aur seekho

Chalo pehle sample `1500` par code ka dry run karte hain.

[[visual:amicable-dry-run]]

| a | b | a < b ≤ n? | sb | Kya hota hai |
|---|---|---|---|---|
| 12 | 16 | haan | 15 | 15, 12 nahi hai, aage chalo |
| 220 | 284 | haan | 220 | 220 284 chhapo |
| 284 | 220 | nahi | - | chhod do |
| 1184 | 1210 | haan | 1184 | 1184 1210 chhapo |
| 1210 | 1184 | nahi | - | chhod do |

Sirf 2 lines chhapti hain, to `NONE` nahi chhapta.

**Time complexity (samay) kya hai?** Bahar wala loop lagbhag `n` baar chalta hai, aur har divisor sum lagbhag √a steps leta hai. Ye O(n √n) hai: `n = 20000` ke liye lagbhag 20000 × 141, yaani 3 × 10^6 ke kareeb steps. Partner sums thoda aur jodte hain.

**Space complexity kya hai?** O(1): bas `n`, `a`, `b`, `d`, 2 sums aur ek counter.

**Dilchasp observations.**

- Friendly pairs kam milte hain. 20000 se neeche sirf 8 hain, aur unme se ek, 12285 14595, me dono numbers odd hain.
- Koi number 2 pairs me nahi ho sakta, kyunki uska divisor sum ek tay number hai.

**Aam galtiyan.**

- `a <= b`, to perfect numbers pairs ki tarah chhap jaate hain.
- `b <= n` ka check nahi, to gayab token wala pair chhap jaata hai.
- `a / d` ko tab bhi jodna jab wo `d` ke barabar ho, jo squares ke sums bigaad deta hai.
- Sum 0 se aur loop `d = 2` se shuru karna, jo divisor 1 bhool jaata hai.
- `NONE` loop ke andar chhapna, har fail hone wale `a` ke liye ek baar.

> **Note:** Jab jawab "kuch nahi" ho sakta hai, to jo chhapo use gino aur `NONE` ka faisla loop ke baad karo. Flag ya counter saaf tareeka hai.

**Related problems.** `perfect-number-check` ek divisor sum nikal kar use number se milata hai. `count-divisors-fast` divisors ginne ke liye yahi `d * d <= n` loop use karta hai.

**Interview follow-up.** `n = 10^6` ke liye ise tez kaise karoge? Pehle har divisor sum ek list me rakh lo, jaise brute karta hai, to har partner check ek lookup ban jaata hai. Isme O(n log n) time aur O(n) memory lagti hai.

**Har divisor sum `d * d <= a` wale loop se nikalo, partner ko sirf `a < b <= n` hone par test karo, aur `NONE` sirf tab chhapo jab koi pair na chhapa ho.**
