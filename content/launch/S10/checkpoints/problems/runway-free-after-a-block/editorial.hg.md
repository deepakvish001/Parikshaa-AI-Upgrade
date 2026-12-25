## Samasya

**Batao ki flights ka block kab khatam hota hai, jab ek ek flight badalti rehti hai.**

```text
Input     Output
4 4       18
0 5       7
12 3      10
4 2
6 1
2 1 4 0
1 2 1 3
2 2 4 0
2 1 3 0
```

Pehle sawal me flight 2 der se 12 par aati hai, to runway intezaar karta hai. Baaki uske peeche lagti hain aur 18 par khatam hoti hain.

## Samasya samjho

- Kram tay hai, to ek flight se agli tak sirf finish minute matter karta hai.
- Sawal apna start minute `s` use karta hai aur kuch nahi badalta.
- Finish minutes 32 bits se aage jaate hain.

> **Note:** Range ke andar intezaar kai jagah ho sakta hai, to sirf sums kaafi nahi.

## Hal tak pahuncho

### Example 1: do flights ke do blocks

Flights (0,5) aur (12,3) lo: total 8, done 15. Phir (4,2) aur (6,1): total 3, done 7. Jodne par total 11 aur done, 15 plus 3 aur 7 me bada, yaani 18.

**Kyun ye example?** Left block ka intezaar poore right block ko aage dhakelta hai.

### Brute force

Har sawal me flights ek ek karke utaro. Ye har baar 50000 steps tak hai, kul lagbhag 2.5·10^9.

### Optimal

Start s se block `max(s + total, done)` par khatam hota hai, jahan done khali runway par uska finish hai. Kram me do blocks phir aisi hi jodi dete hain: total sum hai, done `max(left.done + right.total, right.done)` hai. To segment tree ye jodi rakhta hai. Badlav ek raasta dobara banata hai, aur sawal range ke pieces baayen se daayen lagata hai.

## Code likho

Input padho, `runwayFree` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:runway-free-after-a-block-run]]

Time complexity O(n + q log n) hai aur extra space O(n) hai.

Aam galti: range ke right wale pieces ulte kram me lagana. Jodna symmetric nahi hai.

**Agar block `max(s + x, y)` jaisa kaam karta hai, to blocks jud sakte hain aur segment tree unhe rakh sakta hai.**
