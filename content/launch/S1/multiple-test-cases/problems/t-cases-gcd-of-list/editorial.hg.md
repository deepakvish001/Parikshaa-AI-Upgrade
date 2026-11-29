## Samasya

**Jasleen Kapurthala me ribbon ki workshop chalati hai. Uske paas `t` orders hain (1 ≤ t ≤ 10^4). Ek order me `n` ribbons hain jinki lengths 1 se 10^18 units tak hain, aur saare orders ke `n` ka jod zyada se zyada 4 × 10^4 hai. Wo order ke har ribbon ko ek hi length ke tukdon me kaatti hai, bina kuch bache, aur wo length jitni ho sake utni badi chahti hai. Har order ke liye wo length chhaapo.**

```text
Input:  3
        3
        12 18 30
        2
        35 14
        1
        17
Output: 6
        7
        17
```

Koi tukde ki length tab chalti hai jab wo har ribbon ko divide kare. Aisi sabse badi length saari lengths ka **greatest common divisor**, yaani gcd, hai. gcd tumne remainder loop ke saath dekha tha. Ab ek case me kai numbers hain, aur kai cases hain.

## Samasya samjho

**Input.** Line 1 me `t` hai. Phir har order 2 lines leta hai: ek me `n`, aur ek me `n` lengths. Starter khaali hai, isliye sab kuch tum khud padhoge.

- 1 ribbon ka jawab kya hai? Uski apni length. Ek number ka gcd wahi number hai.
- Kya jawab 1 ho sakta hai? **Haan.** 35 aur 14 ke liye ye 7 hai, par 4, 9 aur 6 ke liye 1: 1 unit ke tukde hamesha chalte hain.
- Numbers kitne bade hain? 10^18 tak, isliye har length aur gcd ko 64 bits chahiye.
- "`n` ka jod zyada se zyada 4 × 10^4" kyun? Ek order me 4 × 10^4 ribbons ho sakte hain, ya 10^4 chhote orders. Dono haalat me poore input me zyada se zyada 4 × 10^4 lengths hain.

**Output.** `t` lines, har order ka gcd.

> **Note:** Kai numbers ka gcd ek ek number karke banaya ja sakta hai: gcd(a, b, c) = gcd(gcd(a, b), c). Isliye ek chalta hua `g` rakho, aur har nayi length ko Euclid ke loop se usme jodte jao.

## Hal tak pahuncho

Har case ke liye: `n` padho. Pehli length `g` me padho. Baaki `n - 1` lengths me se har `x` ke liye, remainder loop se `g` ko gcd(`g`, `x`) se badlo: jab tak `b > 0`, `a, b = b, a % b` set karo. `g` chhaapo.

**Udaharan 1:** orders `12 18 30`, `35 14`, `17` → `6 7 17`

Kyun ye example? Ye pehla sample hai. Order 1 me `g` 12 hai, phir gcd(12, 18) = 6, phir gcd(6, 30) = 6. Order 2 se 7 aata hai. Order 3 me 1 ribbon hai, isliye jawab 17 hai, Euclid ki zaroorat hi nahi.

**Udaharan 2:** orders `1000000000000000000 999999999999999998 500000000000000000` aur `999999999999999989 3` → `2 1`

Kyun ye example? Ye doosra sample hai. Pehli 2 lengths me 2 ka fark hai, aur dono even hain, isliye unka gcd 2 hai. Numbers `int` me nahi aate, isliye ye sample 32-bit program ko turant tod deta hai.

**Udaharan 3:** orders `4 8` aur `3 9` → `4 3`

Kyun ye example? Agar `g` saare cases se pehle ek baar banaya gaya, to order 2 4 se shuru hota hai. Phir gcd(4, 3) = 1 aur gcd(1, 9) = 1, aur ye `3` ki jagah `1` chhaapta hai.

**Udaharan 4:** orders `4 9 1` aur `5` → `1 5`

Kyun ye example? 4 aur 9 ke baad `g` pehle hi 1 hai. Wahan `break` karne ka mann karta hai. Par tab length 1 kabhi padhi nahi jaati. Agla order us 1 ko apna `n` samajh kar padhta hai, aur uske baad sab kuch khisak jaata hai.

| Order | Lengths | Har length ke baad g | Jawab |
|---|---|---|---|
| 1 | 12 18 30 | 12, 6, 6 | 6 |
| 2 | 35 14 | 35, 7 | 7 |
| 3 | 17 | 17 | 17 |

**Observations.**

- `g` sirf ghat sakta hai ya waisa hi reh sakta hai, kyunki gcd(`g`, `x`), `g` ko divide karta hai.
- Ek baar `g` 1 ho jaaye, to 1 hi rehta hai. Jawab pata hai, par input khatam nahi hua.
- Har Euclid run bahut kam rounds leta hai, 64-bit numbers ke liye zyada se zyada lagbhag 90.

### Brute force

Har mumkin tukde ki length `d` try karo, sabse chhoti length se 1 tak neeche, aur pehle aise `d` par ruk jao jo order ki saari lengths ko divide kare.

```text
READ t
REPEAT t TIMES:
    READ n and the n lengths
    m ← the smallest length
    FOR d FROM m DOWN TO 1:
        IF d divides every length THEN
            PRINT d
            STOP this loop
```

Ye sahi hai, par bade numbers ke liye bekaar: 10^18 ke paas ki lengths ke saath ye lagbhag 10^18 values of `d` try kar sakta hai. Hamara brute checker iski jagah ek bana banaya gcd tool use karta hai, sirf jawab jaanchne ke liye.

### Optimal

```text
READ t
REPEAT t TIMES:
    READ n
    READ g            (the first length)
    REPEAT n - 1 TIMES:
        READ x
        a ← g, b ← x
        WHILE b > 0:
            r ← a mod b
            a ← b
            b ← r
        g ← a
    PRINT g
```

**Ek galat mod: jaldi rukna.** "Agar `g` 1 hai, to `break`" chaalaak lagta hai. Us order ka chhapa jawab sahi bhi hota hai. Par uski baaki lengths input me reh jaati hain, aur agla order unhe apna `n` aur apni lengths samajh kar padhta hai. Hamesha poora case padho.

> **Note:** `g` ko cases wale loop ke andar banao, case ki apni pehli length se. Bahar rehne wala `g` ab tak ke har order ka gcd rakhta hai, aur wo kabhi wapas badh nahi sakta.

## Code likho

Submit karne se pehle ye jaancho:

- Kya tum har case ke liye `n` padhte ho, phir bilkul `n` lengths?
- Kya `g` cases wale loop ke andar banta hai?
- Kya `g`, `x`, `a` aur `b` 64-bit hain?
- Kya Euclid ka loop `b > 0` tak chalta hai aur jawab `a` me deta hai?
- Kya koi aisa `break` nahi hai jo case ka baaki hissa chhod de?
- Kya JavaScript `BigInt` use karta hai?

[[code-tabs]]

## Jaancho aur seekho

Chalo pehle sample par code ka dry run karte hain.

[[visual:gcd-cases-dry-run]]

| Kadam | a | b |
|---|---|---|
| gcd(12, 18) | 12 | 18 |
| | 18 | 12 |
| | 12 | 6 |
| | 6 | 0 |

To gcd(12, 18) = 6. Phir gcd(6, 30) jaldi hota hai: 30 mod 6 = 0, to `g` 6 hi rehta hai.

**Time complexity (samay) kya hai?** Har Euclid run O(log V) rounds leta hai, jahan V zyada se zyada 10^18 hai. Har length ek baar judti hai, to kul O(S × log V) hai, jahan S ≤ 4 × 10^4, `n` ka jod hai. Ye bas kuch million steps hain.

**Space complexity kya hai?** O(1): hum har length padhte hain aur turant use karte hain, koi list rakhe bina.

**Dilchasp observations.**

- Lengths ka kram gcd nahi badalta.
- Tum `g = 0` se bhi shuru karke saari `n` lengths jod sakte ho, kyunki gcd(0, x) = x. Pehli length se shuru karna bhi utna hi achha hai.

**Aam galtiyan.**

- `g` ko saare cases se pehle ek baar banana.
- Lengths ko `int` me padhna.
- `g` 1 hote hi `break`, jisse lengths bina padhe reh jaati hain.
- Euclid ke loop ke baad `a` ki jagah `b` chhaapna, jo hamesha 0 hota hai.

> **Note:** Aisa order rakh kar test karo jiska gcd aakhri length se pehle hi 1 ho jaaye, aur uske baad ek aur order. Ye jaldi wala `break` turant pakad leta hai.

**Related problems.** `gcd-by-remainder` usi loop se 2 numbers ka gcd nikalta hai. `t-cases-reverse-each` 64-bit numbers wala ek aur multi-case problem hai. `t-cases-is-prime` me bhi har case me naya flag chahiye.

**Interview follow-up.** Iski jagah order ka least common multiple kaise nikaaloge? lcm(a, b) = a / gcd(a, b) × b use karo, ek ek length jodte hue. Pehle divide karo, taaki beech ka kadam chhota rahe, aur overflow par nazar rakho, kyunki lcm 10^18 se bahut aage badh sakta hai.

**Har case me `g` ko uski apni pehli length se shuru karo, baaki har length Euclid ke loop se jodo, poora case padho, aur sab kuch 64 bits me rakho.**
