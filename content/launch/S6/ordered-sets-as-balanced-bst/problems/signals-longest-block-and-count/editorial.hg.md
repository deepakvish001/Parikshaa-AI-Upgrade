## Samasya

**Har signal lagne ya hatne ke baad sabse lamba block aur itne lambe blocks ki ginti batao.**

```text
Input       Output
100 5       70 1
add 30      35 2
add 65      35 1
add 50      50 1
remove 30   50 2
remove 65
```

30 wala signal 30 aur 70 ke blocks banata hai. 65 wala 70 ko 35 aur 35 me todta hai. 30 aur 65 dono hatne ke baad akela 50 wala signal 50 ke do blocks chhodta hai.

## Samasya samjho

- `0` aur `len` par hamesha signal hai, to har naye point ke dono taraf padosi hota hai.
- Kai blocks ki length ek ho sakti hai.
- Remove do blocks ko ek lambe block me jodta hai.

> **Note:** Removals ki wajah se sabse lambi length dobara badh sakti hai, to ek stored maximum kaafi nahi.

## Hal tak pahuncho

### Example 1: 12 km ki line

3 aur 9 par signals lagao: blocks 3, 6, 3 hain, to jawab 6 ek baar. 6 par lagao: sab blocks 3, to 3 chaar baar. 3 hatao: blocks 6, 3, 3 hain, to 6 ek baar.

**Kyun ye example?** Sabse lambi length pehle girti hai, phir badhti hai, aur ginti kaafi badalti hai.

### Brute force

Har badlaav ke baad saare signals sort karke saare blocks dekho. 100000 badlaav me ye karib 10^10 steps hain.

### Optimal

Ordered set me `x` ke padosi `l` aur `r` dhoondho. Add `r - l` length ka ek block hata kar `x - l` aur `r - x` banata hai. Remove iska ulta karta hai. Length se count wala ordered map ye teen updates leta hai, aur uski aakhri entry hi jawab hai. Jis length ka count zero ho jaaye use erase karo. Har badlaav O(log n) ka hai.

## Code likho

Input padho, `longestBlocks` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:signals-longest-block-and-coun-run]]

Time complexity O(q log q) hai aur extra space O(q) hai.

Aam galti: lengths ka sirf set rakhna. Barabar length ke do blocks ek entry ban jaate hain, aur ek hatane par dono kho jaate hain.

**Sorted points me ek badlaav sirf padosiyon ko chhoota hai.**
