## Samasya

**Batao ki do tree ki shape aur har jagah ke numbers same hain ya nahi.**

```text
Input          Output
6              1
4 2 9 -1 6 5
6
4 2 9 -1 6 5
```

Dono chart 4 se shuru hote hain, left me 2 aur right me 9 hai, aur aakhri stop tak aisa hi hai, to jawab 1 hai.

## Samasya samjho

- Input me do tree ek ke baad ek diye hain.
- Left aur right alag jagah hain.
- Jawab sirf ek `1` ya `0` hai.

> **Note:** Numbers same hona kaafi nahi. Unka same jagah par hona zaroori hai.

## Hal tak pahuncho

### Example 1: ek stop ki jagah badli

Charts `7 3 5` aur `7 3 -1 5` lo. Dono ka top stop 7 hai, aur dono me left par 3 hai. Pehle chart me 5, 7 ke right me hai. Doosre chart me 7 ki right jagah khali hai, kyunki 5, 3 ke neeche hai. Ek taraf khali hai aur doosri nahi, to jawab 0.

**Kyun ye example?** Dono charts me 7, 3 aur 5 hain, phir bhi wo copy nahi hain.

### Brute force

Har stop ko top se uske mod ka naam do, jaise left phir right. Har chart ke mod aur number ke jode jama karo aur dono sets milao. Ye sahi hai, par lambe naamon me O(n · h) time aur memory lagti hai.

### Optimal

Dono tree par ek saath chalo. Har kadam par dono me se ek-ek jagah haath me hoti hai. Dono khali hon to wo hissa match hai. Sirf ek khali ho to chart alag hain. Dono maujood hon to numbers barabar hone chahiye, aur phir left hisse aur right hisse bhi match karne chahiye. Pehla farak milte hi khoj khatam, to zyada se zyada n jagah dekhi jaati hain.

## Code likho

Input padho, `sameChart` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:two-depot-route-charts-match-run]]

Time complexity O(n) hai aur extra space O(h), h is the height hai.

Aam galti: jab sirf ek jagah khali ho tab true lautana. Tab extra stop pakda nahi jaata.

**Do tree milane ke liye dono me ek saath chalo.**
