## Samasya

**Har junction ke liye batao ki ghaat se bina junction dohraye route ki parity kya ho sakti hai.**

```text
Input   Output
5 5     LRBBB
1 2
2 3
3 4
4 2
4 5
```

Sample 1 me triangle `2-3-4` odd hai. Porter uske kisi bhi taraf se ja sakta hai, to 3, 4 aur 5 free hain.

## Samasya samjho

- Route koi junction nahi dohrata, to loop me baar baar ghoomna allowed nahi.
- `L` matlab even galiyan aur `R` matlab odd galiyan.
- `B` matlab alag parity wale do alag routes hain.

> **Note:** Jo tukda koi ek junction band karne par bhi connected rahe, wo biconnected component hai. Akeli gali bhi aisa tukda hai.

## Hal tak pahuncho

### Example 1: ek square, phir ek triangle

Square `1-2-3-4` aur triangle `3-5-6` lo. Square even hai, to 2 aur 4 `R` hain aur 3 `L`. Triangle 3 se shuru hota hai aur odd hai, to 5 aur 6 `B` hain.

**Kyun ye example?** Odd loop junction 3 ke peeche hai, isliye 2, 3 aur 4 par koi asar nahi.

### Brute force

Bina dohraye har route try karo. Hazaron loops me routes ki ginti bahut hi badi ho jaati hai.

### Optimal

Junction tak ka route tukdon ki ek tay chain se guzarta hai. Bipartite tukde me entry aur exit ke beech parity tay hai. Non-bipartite me dono parity milti hain. To ek DFS se tukde nikalo, har ek ko gali ke siron ki depth parity se check karo, aur flag ghaat se neeche bhejo.

## Code likho

Input padho, `shoulders` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:porter-rod-which-shoulder-arri-run]]

Time complexity O(n + m) hai aur extra space O(n + m) hai.

Aam galti: (junction, parity) states par BFS chalana, jo junction dohrane wali walks bhi ginta hai.

**Simple paths ki parity block dar block tay hoti hai.**
