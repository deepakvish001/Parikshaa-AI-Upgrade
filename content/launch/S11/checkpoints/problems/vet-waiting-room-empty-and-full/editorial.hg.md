## Samasya

**Arrivals aur calls ke wo sequences gino jo 0 aur c ke beech rehte hain aur 0 aur c dono par jaate hain.**

```text
Input     Output
2 1 2 2   2
```

2 jagah aur shuru me 1 jaanwar ke saath, 2 arrivals aur 2 calls ke chaar kram valid rehte hain. Unme se sirf do khali aur full dono room tak pahunchte hain.

## Samasya samjho

- Room size ek walk hai jo `IN` par upar aur `OUT` par neeche jaati hai, aur hamesha `s + a - d` par khatam hoti hai.
- Morning uske words se tay hoti hai, to har walk ek hi baar ginte hain.
- Agar aakhri jagah room ke bahar hai, to jawab 0 hai.

> **Note:** Shuruaat bhi gini jaati hai, to `s = 0` ho to walk khali room pehle hi dekh chuki hai.

## Hal tak pahuncho

### Example 1: do jagah wala room, khali shuruaat

c = 2, s = 0, a = 2, d = 2 lo. Valid mornings IN IN OUT OUT aur IN OUT IN OUT hain. Sirf pehli 2 tak pahunchti hai. Formula se: 0..2 me 2 walks, 0..1 me 1 walk, aur 1..2 me koi walk nahi kyunki wo 0 se shuru hoti hai. To jawab 2 - 1 = 1.

**Kyun ye example?** Walk ek deewar par shuru hoti hai, isliye chaar me se do strips kuch nahi deti aur ghatana saaf dikhta hai.

### Brute force

Har event ke baad har room size aur dono flags ke liye tareeke rakho. Das lakh events aur bade room par ye karib 10^12 steps hain.

### Optimal

Maano P(lo, hi) wo walks ginta hai jo [lo, hi] me rehti hain. Inclusion-exclusion se jawab P(0,c) - P(1,c) - P(0,c-1) + P(1,c-1) hai. P nikaalne ke liye strip ko 0..w par le aao aur walks ko levels -1 aur w+1 par baar-baar reflect karo. Bachta hai C(a+d, u) ka jod un saare u par jo a ke barabar hain modulo w+2, minus wahi jod un u par jo d-1-(s-lo) ke barabar hain modulo w+2. Ek strip me (a+d)/(w+2) terms lagte hain.

## Code likho

Input padho, `countMornings` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:vet-waiting-room-empty-and-ful-run]]

Time complexity O(a + d) hai aur extra space O(a + d) hai.

Aam galti: har deewar par sirf ek baar reflect karna. Walk upar, phir neeche, phir upar takra sakti hai.

**Pehle "chhoona zaroori" ko "bachna zaroori" banao, phir reflection har strip gin deta hai.**
