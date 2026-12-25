## Samasya

**Har chhatri ko uske do shelves me se ek par rakhne ke tareeke gino, ek shelf par ek chhatri.**

```text
Input   Output
6 4     6
1 2
2 3
4 5
5 4
```

Shelf 1, 2, 3 ek group hain jisme do chhatriyan hain, to teeno me se ek shelf khaali rahegi. Shelf 4 aur 5 ki do chhatriyan aapas me badal sakti hain. Shelf 6 khaali rehti hai. To 3 · 2 · 1 = 6.

## Samasya samjho

- Har chhatri apne shelves me se theek ek chunti hai.
- Ek shelf par zyada se zyada ek chhatri.
- Ek bhi group na bhara ja sake to jawab 0 hai.

> **Note:** Jin groups me koi shelf common nahi, wo independent hain, to unki gintiyan multiply hoti hain.

## Hal tak pahuncho

### Example 1: ek chain aur ek self tag

Tags (1,2), (2,3), (3,3) lo. Teesri chhatri ko shelf 3 par hi baithna hai, to doosri 2 par aur pehli 1 par jaati hai. Ek hi tareeka hai.

**Kyun ye example?** Same shelf do baar wala tag koi chunav nahi chhodta, jabki lamba cycle do chunav deta hai.

### Brute force

Har chhatri ke dono shelves try karo. 50000 chhatriyon par ye 2 ki power 50000 chunav hain.

### Optimal

Shelves ko vertices aur chhatriyon ko edges maano; har edge apna ek sira chunta hai, aur koi sira do baar nahi. DSU se groups jodo aur har group ke shelves, chhatriyan aur self tag hai ya nahi rakho. Chhatriyan shelves se zyada hon to jawab 0. Ek kam wala connected group tree hai: khaali shelf chuno aur baaki sab tay ho jaata hai, to utne tareeke jitne shelves. Barabar ho to theek ek cycle hai: wo do taraf ghoom sakta hai, ya ek agar self tag hai, aur baaki sab tay hai.

## Code likho

Input padho, `countPlacings` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:lost-umbrellas-two-shelf-tags-run]]

Time complexity O((n + m) · α(m)) hai aur extra space O(m) hai.

Aam galti: akele self tag wale cycle ko 2 tareeke dena.

**Har item ki do jagah ho to graph banao aur har component me edges ko vertices se milao.**
