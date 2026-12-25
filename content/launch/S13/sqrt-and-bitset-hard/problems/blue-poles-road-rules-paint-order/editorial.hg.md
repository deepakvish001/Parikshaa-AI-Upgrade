## Samasya

**Blue khambon ke possible numbers gino aur `h` ke sabse paas wala batao.**

```text
Input   Output
8 5 7   4 6
1 2 1
2 3 1
4 5 0
5 6 0
7 8 1
```

Teen groups se 1 ya 2, 0 ya 3, aur hamesha 1 milta hai. Isliye totals 2, 3, 5 aur 6 hain, aur 7 ke sabse paas 6 hai.

## Samasya samjho

- Ek jude hue group ki zyada se zyada do rangai hoti hain: ek, aur uski ulti.
- Niyam tab takraate hain jab sadak aisa rang maange jo us sire ka ho hi nahi sakta.
- `h` khud impossible ho sakta hai. Hum uske dono taraf dekhte hain.

> **Note:** Bina sadak wala crossing bhi ek group hai. Wo 0 ya 1 deta hai.

## Hal tak pahuncho

### Example 1: do barabar groups

4 crossings lo, sadkein 1-2 aur 3-4, dono ka niyam 0. Har group 0 ya 2 blue khambe deta hai, to uska difference 2 hai. Hamare paas 2 ki do copies hain. Do baar 2 se shift karo: {0}, phir {0, 2}, phir {0, 2, 4}. Teen numbers possible hain.

**Kyun ye example?** Do barabar differences me beech wale total 2 ko sirf ek copy chahiye. Isliye dono copies ko jodkar ek 4 nahi banana hai.

### Brute force

Totals ka set rakho aur har group se use badhao. 30000 groups aur 60000 totals me ye karib ek billion ya zyada steps hain.

### Optimal

Jis group ke hisse `x` aur `y` hain wo hamesha `min(x, y)` deta hai, aur upar se 0 ya `|x - y|`. In differences ka jod `n` tak hi hai, isliye alag differences karib 350 se zyada nahi. Agar koi difference `d` do se zyada baar aaye, to copies ke pairs ko `2d` me daalo aur ek ya do rakho. Banne wale totals wahi rehte hain. Ab hazaar se kam shifts bachte hain. Har ek `n` bits par `reach |= reach << d` hai, jiska kharcha `n / 64` word steps hai.

## Code likho

Input padho, `bluePoles` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:blue-poles-road-rules-paint-or-run]]

Time complexity O(n + m + n · sqrt(n) / 64) hai aur extra space O(n + m) hai.

Aam galti: saare pairs ko `2d` me daal dena. Do copies hon to `d` size ka kuch bachta hi nahi.

**Jab sizes ka jod n ho, to alag sizes kam hote hain, aur baaki kaam bitset karta hai.**
