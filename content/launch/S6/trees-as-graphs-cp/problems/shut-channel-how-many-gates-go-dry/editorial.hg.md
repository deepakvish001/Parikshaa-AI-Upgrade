## Samasya

**Har band channel ke liye gino ki kitne gates ka gate 1 se raasta khatam hota hai.**

```text
Input   Output
6 3     3 1 2
2 1
2 3
2 4
5 1
6 5
1 2 4
```

Gate 1, gates 2 aur 5 ko feed karta hai. Gate 2, gates 3 aur 4 ko, aur gate 5, gate 6 ko. Channel 1 (2-1) se gates 2, 3, 4 sookhte hain. Channel 2 (2-3) se gate 3. Channel 4 (5-1) se 5 aur 6.

## Samasya samjho

- Channel numbers input ke kram me 1 se shuru hote hain.
- Sirf gate 1 se door wala gate aur uske neeche ke gates sookhte hain.
- Plans ek doosre par jamaa nahi hote.

> **Note:** Har gate tak ek hi raasta hai, to us raaste ka channel band hua to koi doosra raasta nahi.

## Hal tak pahuncho

### Example 1: line ke beech ka channel

Line 1-2-3-4-5 lo aur channel 2-3 band karo. Paani sirf 1 aur 2 tak jaata hai. Gates 3, 4 aur 5 sookhe, to jawab 3. Gate 3 ka subtree size bhi 3 hai.

**Kyun ye example?** Isse dikhta hai ki poori poonch sookhti hai, sirf padosi nahi.

### Brute force

Har plan me gate 1 se khule channels par paani failao aur bache gates gino. 50000 plans aur 50000 gates par ye arabon steps hain.

### Optimal

Gate 1 par root karo. Gates ko reverse breadth-first order me lo aur har size ko uske feeder me jodo. Ab kisi gate ka `size` khud ko aur usse paani paane wale saare gates ko ginta hai. Channel ke liye wo sira lo jiska parent doosra sira hai.

## Code likho

Input padho, `dryGates` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:shut-channel-how-many-gates-go-run]]

Time complexity O(n + q) hai aur extra space O(n) hai.

Aam galti: ye maan lena ki channel ka doosra number neeche wala gate hai.

**Tree ki ek edge kaatne se theek ek subtree alag hota hai.**
