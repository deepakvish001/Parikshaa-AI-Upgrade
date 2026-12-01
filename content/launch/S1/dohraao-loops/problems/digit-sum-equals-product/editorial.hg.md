## Samasya

**Ek number balanced hai jab uske digits ka sum uske digits ke product ke barabar ho. 1 se `n` tak (1 ≤ n ≤ 10^6) balanced numbers gino. 1 digit wala har number balanced hai, aur 0 digit product ko 0 bana deta hai.**

```text
Input:  30
Output: 10
```

Yahan digit chapter ke do puraane dost milte hain: digit sum aur digit product. Hum dono ko ek hi andar wale loop me chalate hain, 1 se `n` tak har number ke liye. Yaani ye ginti wale `for` loop ke andar ek digit `while` loop hai. Traps shuruaati values aur digit 0 me hain.

## Samasya samjho

**Input.** Ek poora number `n`, starter me pehle se padha hua.

- Kya 1 balanced hai? **Haan.** Uska sum 1 hai aur product 1. 1 se 9 tak har number ke liye yahi sach hai.
- 0 digit kya karta hai? Wo sum me kuch nahi jodta, par product ko 0 bana deta hai. Kyunki 1 se upar har number ka sum kam se kam 1 hai, 0 digit wala number kabhi balanced nahi hota.
- Kya khud `n` shaamil hai? **Haan.** "1 se `n` tak" ka matlab dono kinare.
- Product kitna bada ho sakta hai? 10^6 tak ke number me zyada se zyada 7 digits hain. Khud 10^6 me 0 hai, isliye sabse bada product 9^6 = 531441 hai. `int` kaafi hai.

**Output.** Ek poora number: count.

> **Note:** Sum 0 se shuru hota hai, kyunki 0 wo number hai jo jodne par kuch nahi badalta. Product 1 se shuru hota hai, kyunki 1 wo number hai jisse guna karne par kuch nahi badalta. Product ko 0 se shuru karna yahan sabse aam chook hai.

## Hal tak pahuncho

Ketaki numbers ko ek ek karke dekhti. Har number ke liye wo uske digits likhti, unhe jodti, guna karti, aur jab 2 nateeje barabar hon tab ek tick lagati. End me wo ticks ginti. Yahi hamara plan hai: `x` par ek bahar wala loop, aur uske andar `x` ke digits par ek chaal jo sum aur product dono ek saath banati hai.

**Udaharan 1:** `n = 30` → `10`

Kyun ye example? Ye pehla sample hai. Numbers 1 se 9 se 9 milte hain, aur 10 se 30 tak sirf 22 balanced hai. Numbers 10, 20 aur 30 ka product 0 hai. Agar program 0 digits chhod de, to wo inhe balanced maanta hai aur 13 chhaapta hai.

**Udaharan 2:** `n = 250` → `14`

Kyun ye example? Ye doosra sample hai. Isme pehle 3-digit balanced numbers judte hain: 123, 132, 213 aur 231, jahan sum aur product dono 6 hain. 312 aur 321 bhi balanced hain, par wo 250 ke paar hain, isliye count 9 + 1 + 4 = 14 hai.

**Udaharan 3:** `n = 1` → `1`

Kyun ye example? Ye sabse chhota input hai. Bahar wala loop ek baar chalta hai, aur 1 balanced hai. `n - 1` par rukne wala loop kabhi nahi chalta aur 0 chhaapta hai.

**Udaharan 4:** `n = 22` → `10`

Kyun ye example? Khud `n` jawab ka aakhri number hai. Ye ek kadam pehle rukne wale loop ko pakadta hai, jo 9 chhaapta.

| x | digits | sum | product | balanced? |
|---|---|---|---|---|
| 7 | 7 | 7 | 7 | haan |
| 20 | 2, 0 | 2 | 0 | nahi |
| 22 | 2, 2 | 4 | 4 | haan |
| 24 | 2, 4 | 6 | 8 | nahi |
| 123 | 1, 2, 3 | 6 | 6 | haan |

**Observations.**

- Balanced numbers kam milte hain: 10^6 tak sirf 98 hain.
- Agar ek number balanced hai, to unhi digits ko doosre order me rakh kar bana har number bhi balanced hai, kyunki sum aur product order ki parwaah nahi karte. 1124 ke aise 12 numbers hain.
- Digits `% 10` se daayein se padhe jaate hain, par sum ya product ke liye order maayne nahi rakhta.

### Brute force

Har number ko text me likho. Har character ko digit me badlo. Digits ko language ke `sum` se jodo, aur ek chhote loop me guna karo.

```text
count ← 0
FOR x FROM 1 TO n:
    digits ← the characters of x as text, each turned into a number
    product ← 1
    FOR each d in digits: product ← product × d
    IF sum(digits) = product: count ← count + 1
PRINT count
```

Ye sahi hai, par isme text aur lists lagte hain, jo course me baad me aate hain. Ye dheema bhi hai, kyunki har number ke liye nayi list banata hai.

### Optimal

```text
count ← 0
FOR x FROM 1 TO n:
    m ← x
    s ← 0
    p ← 1
    WHILE m > 0:
        d ← m % 10
        s ← s + d
        p ← p × d
        m ← m / 10
    IF s = p: count ← count + 1
PRINT count
```

**Ek galat mod: shuruaat me `p = 0`.** Ye sum ke `s = 0` jaisa dikhta hai, isliye copy karna aasan hai. Par 0 guna koi bhi digit 0 hai, isliye product kabhi nahi hilta. Sum kam se kam 1 hai, isliye koi number kabhi nahi gina jaata, aur har input 0 chhaapta hai.

**Ek aur galat mod: "zero chhod do".** Kuch learners yaad rakhte hain ki product me 0 use "maar" deta hai aur `if (d != 0) p *= d;` likh dete hain. Ye har 0 ko 1 ka factor maan leta hai. Tab 10 ka sum 1 aur product 1 hai, aur wo galti se gina jaata hai. Problem kehti hai ki 0 digit baaki digits ki tarah ginta hai.

> **Note:** Statement ka koi rule badalne se pehle, jaise 0 digit kaise ginta hai, statement dobara padho. Tests statement ke hisaab se chalte hain, us hisaab se nahi jo aapko natural lagta hai.

## Code likho

Submit karne se pehle ye jaancho:

- Kya bahar wala loop 1 se `n` tak chalta hai, `n` shaamil?
- Kya `m = x`, `s = 0` aur `p = 1` teeno bahar wale loop ke andar hain?
- Kya har digit `p` me guna hota hai, 0 bhi?
- Kya andar wala loop copy `m` par kaam karta hai, `x` par nahi?
- JavaScript me, kya aap `Math.floor(m / 10)` se decimal hissa hataate ho?
- Kya samples `10` aur `14` chhaapte hain?

[[code-tabs]]

## Jaancho aur seekho

Chalo pehle sample par code ka dry run karte hain.

[[visual:balanced-dry-run]]

| x | s | p | baad me count |
|---|---|---|---|
| 1 se 9 | x | x | 9 |
| 10 | 1 | 0 | 9 |
| 21 | 3 | 2 | 9 |
| 22 | 4 | 4 | 10 |
| 30 | 3 | 0 | 10 |

**Time complexity (samay) kya hai?** O(n × D), jahan D digits ki ginti hai, zyada se zyada 7. `n = 10^6` ke liye ye lagbhag 6 × 10^6 digit steps hain. C, C++ aur Java me ye theek hai, aur Python me bhi lagbhag 1 second. Space O(1) hai: `m`, `s`, `p`, `d` aur `count`.

**Mazedaar observations.**

- Ek baar 0 digit mil gaya to `p` 0 hi rehta hai. Aap andar wale loop se jaldi `break` kar sakte ho. Jawab wahi rehta hai, aur thoda samay bachta hai.
- 1 digit wale 9 numbers ke baad agle balanced numbers 22, phir 123, phir 1124 hain. Har nayi lambai ko zyada 1s chahiye, kyunki 1 sum me judta hai par product nahi badalta.
- 10^6 tak 98 numbers balanced hain, isliye jawab hamesha chhota hai, par loop ko phir bhi har number dekhna padta hai.

**Aam galtiyan.**

- Product ko 0 se shuru karna.
- Product me 0 digits chhod dena.
- `s` aur `p` ko bahar wale loop ke upar ek baar set karna.
- Bahar wale loop ko `n - 1` par rokna.
- JavaScript me bina `Math.floor` ke `m / 10` use karna. Ye 2.2 jaise decimals deta hai, isliye digits galat nikalte hain.

> **Note:** Jab aap ek loop me 2 chalti values jodte ho, jaise sum aur product, to har ek ki shuruaati value alag se jaancho. Wo aksar alag hoti hain.

**Related problems.** `product-of-digits` ek number ka digit product hai. `sum-of-digits-big` digit sum hai, bade number ke saath. `armstrong-number-check` bhi ek digit formula ko khud number se milata hai.

**Interview follow-up.** Agar `n` 10^18 tak ho to? Har number jaanchna bahut dheema hai. Par bahut digits wala balanced number zyadatar 1s ka bana hota hai, aur digits ka order maayne nahi rakhta. To aap sambhav digit groups bana kar unke orders gin sakte ho. Iske liye ginti ke tools chahiye jo aap baad me padhoge.

**Sum 0 se, product 1 se, dono bahar wale loop ke andar; har digit dono me jaata hai, 0 bhi; aur khud `n` bhi jaancha jaata hai.**
