## Samasya

**Rescale ki hui similarity matrix ke doosre eigenvector ke signs se awaazon ko baanto, aur eigenvalue aur baant ki price batao.**

```text
Input      Output
1          0.212684 0.230335
4 1 1.00   0 0 1 1
0.00
1.00
3.00
4.00
```

1 aur 3 ke beech ka kamzor link hi wo jagah hai jahan sign badalta hai, isliye pehli do aur aakhri do awaazein alag hoti hain.

## Samasya samjho

- Chhoti `width` mein sirf bahut paas ki awaazein similar hoti hain.
- $\lambda$ kisi bhi baant ki price se bada nahi hota: wo neeche ki seema hai.
- Solver $v$ ya $-v$ de sakta hai, isliye labels awaaz 0 se tay hote hain.

> **Note:** Sabse sasti baant theek theek dhoondhna saari groupings par mushkil search hai. Eigenvector wahi sawaal tab hal karta hai jab entries koi bhi real number ho sakti hain; signs us jawab ko wapas groups mein badalte hain.

## Hal tak pahuncho

### Example 1: do awaazein

Similarity w wala ek link dono totals ko w banata hai. Divide karne par matrix ke diagonal par 1 aur baaki -1 hai. Vector (1, 1) se 0 milta hai aur (1, -1) se 2. Signs alag hain, isliye har awaaz apna group hai aur price w/w + w/w = 2.

**Kyun ye example?** Sab kuch bina solver ke dikh jaata hai.

### Brute force

Coordinates ke pairs ko saade loops mein ghumao jab tak matrix diagonal na ho. 400 awaazon par ek hi sweep mein crores steps lagte hain.

### Optimal

Saari squared distances ek step mein lo, diagonal ko 0 karo aur rows jodo. Dono totals ke square roots se divide karo, symmetric matrices wala solver chalao aur uska doosra column lo. Signs ko entry 0 se milao. Cut similarity table ka ek block hai.

## Code likho

Input padho, `split_calls` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n^2 d + n^3) hai aur extra space O(n^2 d) hai.

Aam galti: Row padh lena jabki solver eigenvectors ko columns mein rakhta hai. Result phir bhi baant jaisa dikhta hai.

**Kamzor links wahan dikhte hain jahan doosra eigenvector zero paar karta hai.**
