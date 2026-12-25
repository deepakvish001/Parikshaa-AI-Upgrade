## Samasya

**Un positions ki length naapo jinka total kharcha `budget` ya kam hai.**

```text
Input    Output
3 18     11.000000000
0 1 2
10 2 2
5 10 1
```

Pehli bay -1 se 1 tak free hai, doosri 8 se 12 tak, teesri -5 se 15 tak. Kharcha -1 aur 10 par theek 18 hota hai, to length 11 hai.

## Samasya samjho

- `reach[i]` free doori hai; paise sirf uske aage wale hisse ke lagte hain.
- Jawab ek length hai, position nahi.
- `-1` matlab koi position budget me nahi; ek akela point `0` deta hai.

> **Note:** Budget 10^15 tak ho sakta hai, to 64-bit integers lo.

## Hal tak pahuncho

### Example 1: rate 1 wali do bays

0 aur 6 par bays rakho, free cable nahi, rate 1, budget 10. 0 aur 6 ke beech kharcha hamesha 6 hai. 0 ke left me har metre 2 badhta hai, to -2 par 10 ho jaata hai. 6 ke right me 8 par 10 hota hai. Length 10 hai.

**Kyun ye example?** Kharche ka bottom flat hai. Dono ends ki search uske andar nahi rukni chahiye.

### Brute force

Aisle ke har unit tukde par chalo aur sasta hissa jodo. Lakhon metres aur 5·10^4 bays ke saath ye bahut slow hai.

### Optimal

Har bay ka kharcha convex hai: beech me flat, dono taraf badhta hua. To sum bhi convex hai aur saste positions ek interval banate hain. Saare mod whole numbers par hain. Pehle `cost(m)` aur `cost(m + 1)` compare karke sabse neecha whole point nikalo. Wo bhi mehenga ho to -1. Har taraf aakhri sasta whole point binary search karo, phir agle point tak ki seedhi line se fraction `(budget - a) / (b - a)` jodo. Saare mod ke bahar slope rates ka sum hai.

## Code likho

Input padho, `goodStretch` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:trolley-spots-within-fuel-budg-run]]

Time complexity O(n · log C), C is the coordinate range hai aur extra space O(n) hai.

Aam galti: andar ka point liye bina poori line par end binary search karna, jabki wahan check monotone nahi hai.

**Convex kharche me pehle bottom dhoondho; phir dono deewarein monotone hain.**
