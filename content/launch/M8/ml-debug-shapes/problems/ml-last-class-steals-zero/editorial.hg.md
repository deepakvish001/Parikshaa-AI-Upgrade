## Samasya

**Cross entropy ki report theek karo taaki har clip apne asli shot ke score se naapi jaaye.**

```text
Input   Output
1       0.01338590 5.01338590
2 3     1
5 0 0
0 0 5
0 0
```

Dono clips drive hain. Pehli column 0 ko score 5 deti hai, isliye loss chhota hai aur wo hit hai; doosri galat shot par sure hai.

## Samasya samjho

- Labels `0` se `c - 1` tak hain aur pehle se hi column number hain.
- Loss tabhi chhota hai jab asli column ka score baaki sab se kaafi bada ho.
- Hits mein bhi wahi labels lagte hain jo loss mein.

> **Note:** Kuch data sets sach mein 1 se ginte hain, aur tab 1 ghatana sahi hai. Faisla karne se pehle file ka sabse chhota aur sabse bada label dekho.

## Hal tak pahuncho

### Example 1: teen shots

Scores 9, 0, 4. Label 0 ka asli score 9 hai, loss 0 ke paas. Abhi ka program column -1 padhta hai, yaani aakhri, aur 4 leta hai: loss 5 ke paas. Label 2 ke liye wo 0 leta hai: loss 9 ke paas.

**Kyun ye example?** Teen alag scores se turant dikh jaata hai ki kaunsa column padha gaya.

### Brute force

Clips par loop chalao aur `z[truth]` padho. Sahi hai, bas bahut clips par dheema.

### Optimal

`np.arange(n)` ke saath `labels` ko seedha column index banao, aur sabse bade column ko bhi unhi `labels` se milao.

## Code likho

Input padho, `shot_losses` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n c) hai aur extra space O(n c) hai.

Aam galti: Index ko maximum se 0 par rok dena. Tab class 0 sahi dikhti hai, par baaki har class ab bhi ek column pehle padhi jaati hai.

**Jo galat index chal jaata hai wo error nahi deta, isliye har class ko ek baar haath se jaancho.**
