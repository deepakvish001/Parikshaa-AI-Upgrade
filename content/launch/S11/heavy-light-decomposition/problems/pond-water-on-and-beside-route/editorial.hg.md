## Samasya

**Raaste par ya usse ek nahar door wale saare talabon ka total paani print karo, jabki ek-ek talab badalta hai.**

```text
Input              Output
7 7                103
1 1 2 2 3 3        201
1 2 4 8 16 32 64   174
2 1 7              110
1 2 100
2 7 1
1 6 5
2 1 7
1 7 0
2 1 7
```

1 se 7 ke raaste ke bagal me junctions 2 aur 6 hain. Un paanch talabon se 103 aata hai, aur junctions 2, 6 aur 7 ke badlaav total badalte hain.

## Samasya samjho

- Talab ek hi baar gina jaata hai, chahe do raaste wale junctions use chhoote hon.
- Ek nahar door ka matlab raaste ke junction se seedha juda, upar ya bagal me.
- Update matra ko badal deta hai, jodta nahi.

> **Note:** Ek junction ke hazaron padosi ho sakte hain, isliye har query me unhe dekhna slow hai.

## Hal tak pahuncho

### Example 1: side nahar wala chhota raasta

1 ke neeche junctions 2, 3, 4 aur 2 ke neeche junction 5 lo, talab 1, 2, 3, 4, 5. 3 se 4 ke raaste me junctions 3, 1, 4 hain, aur ek hi doosra padosi 2 hai, to jawab 1 + 2 + 3 + 4 = 10. Junction 5 do nahar door hai.

**Kyun ye example?** Isse dikhta hai ki bagal wala junction gina jaata hai, par uske neeche latka hua nahi.

### Brute force

Raasta mark karo, phir har padosi, aur jodo. 30000 queries me har ek ke 30000 steps tak.

### Optimal

Heavy chains use karo. Har junction ka zyada se zyada ek heavy child hota hai, baaki sab light. Uski position par uska apna talab aur light children ke talab rakho. Talab badalne par apni position, aur junction light ho to parent ki position, update hoti hai. Fenwick tree chain block ka sum deta hai, aur usme raaste ke junctions aur unke saare light padosi aa jaate hain. Chaar sudhaar bachte hain. Har block ke sabse gehre junction ka heavy child chhoot gaya, use jodo. Sabse upar wale junction ka parent chhoot gaya, use jodo. Har chadhe hue block ka top raaste ke junction ka light child hai, to wo do baar gina gaya, use ghatao. Block ke andar ke heavy padosi pehle se raaste par hain.

## Code likho

Input padho, `waterNearRoute` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:pond-water-on-and-beside-route-run]]

Time complexity O(n + q log² n) hai aur extra space O(n) hai.

Aam galti: bhoolna ki chadha hua chain top apne block me bhi hai aur parent ke light sum me bhi.

**Light children ka sum parent par rakha ja sakta hai, aur ek hi heavy child haath se sambhal sakte hain.**
