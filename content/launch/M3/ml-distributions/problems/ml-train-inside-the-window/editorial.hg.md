## Samasya

**Window mein kisi bhi pal aane wali train ka hisaab do: mean, variance, kuch minutes par density, aur tab tak aa jaane ka chance.**

```text
Input       Output
1           3.000000 8.333333
4 -2 8      0.000000 0.000000
-5 0 7 10   0.100000 0.200000
            0.100000 0.900000
            0.000000 1.000000
```

-2 se 8 tak ki window ka beech 3 hai aur chaudai 10. Minute 7 tak das mein se nau minute nikal chuke hain, isliye chance 0.9 hai.

## Samasya samjho

- Density ek oonchai hai, chance nahi. Sample 2 mein ye 2 hai.
- `x` tak ka chance kabhi 0 se neeche ya 1 se upar nahi jaata.
- Window ke dono sire andar gine jaate hain.

> **Note:** $F$ ko cumulative distribution function, yaani cdf, kehte hain. Ye har distribution ki hoti hai, sirf is seedhi wali ki nahi.

## Hal tak pahuncho

### Example 1: subah ki local

Train minute 10 aur minute 30 ke beech aati hai. Chaudai 20 hai, isliye density 0.05 hai. Minute 15 tak area 5 x 0.05 = 0.25 hai. Minute 40 tak 1 hai. Mean 20 aur variance 400 / 12 = 33.333 hai.

**Kyun ye example?** Isme ek minute window ke andar hai aur ek baad mein, aur sirf pehla fraction ko jaise ka taisa use kar sakta hai.

### Brute force

Minutes ko ek ek karke dekho aur teen branches rakho: pehle, andar aur baad mein. Ye tez to hai, par likhne mein lamba hai.

### Optimal

Poore array ko `a` aur `b` se compare karke mask banao, aur usse oonchai ya 0 chuno. Chance ke liye sab minutes ka fraction nikaalo aur clip karo: clip hi dono bahar wali branches ka kaam kar deta hai.

## Code likho

Input padho, `window_facts` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(m) hai aur extra space O(m) hai.

Aam galti: Clip bhool jaana. Tab window ke bahut baad wale minute ko 1.2 jaisa chance milta hai, jo koi chance ho hi nahi sakta.

**Density oonchai hai, chance area hai, aur area 0 aur 1 ke beech rehta hai.**
