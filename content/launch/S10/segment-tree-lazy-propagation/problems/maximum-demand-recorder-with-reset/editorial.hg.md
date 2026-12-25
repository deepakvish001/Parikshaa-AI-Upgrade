## Samasya

**Add aur set ke saath loads rakho, aur resets ke saath range ka sabse bada recorded peak batao.**

```text
Input      Output
3 8        8
5 2 8      15
3 1 3      12
1 1 2 10   8
2 1 1 1
3 1 2
4 1 2
3 1 2
1 1 3 -4
3 3 3
```

Pehla jawab 8 hai. Pehle do me 10 jodne par peak 15 aur 12 hote hain, aur transformer 1 ko 1 set karne par 15 rehta hai. Reset se uska peak 1 ho jaata hai, to agla jawab 12. Transformer 3 ka 8 rehta hai.

## Samasya samjho

- Peak ek transformer ka hai aur uske pichhle reset ke baad ke saare loads dekhta hai.
- Reset load nahi badalta.
- Load aur peak negative ho sakte hain.

> **Note:** Jawab samay aur range dono par ek saath maximum hai.

## Hal tak pahuncho

### Example 1: ek transformer

Load 3. 5 jodo, phir -10, phir 2: loads 8, -2, 0 aur peak 8. Ruka hua total -3 hai, jisse akele 8 kabhi na dikhta.

**Kyun ye example?** Isse dikhta hai ki ruke hue tag ko apna sabse ooncha point yaad rakhna padta hai.

### Brute force

Range ka har transformer ek ek karke update karo, karib 1 billion steps.

### Optimal

add x ko y -> max(y + x, -inf) aur set v ko y -> max(y - inf, v) likho. Aise do niyam milkar usi tarah ka ek bante hain. Tag aakhri niyam (a, b), raaste ka sabse ooncha niyam (A, B) aur reset hone ka flag rakhta hai. Naya ooncha niyam purane aakhri niyam ke through padha jaata hai. Ye niyam values ka kram nahi badalte, to node ka sabse bada load aur peak seedhe update hote hain.

## Code likho

Input padho, `peakRecorder` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maximum-demand-recorder-with-r-run]]

Time complexity O((n + q) log n) hai aur extra space O(n) hai.

Aam galti: peak sirf aakhri load se lena. Do ruke badlavon ke beech load zyada ho sakta tha.

**History ke sawaal me lazy tag ko bhi history le chalni padti hai.**
