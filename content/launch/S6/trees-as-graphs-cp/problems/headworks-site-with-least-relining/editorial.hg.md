## Samasya

**Wo survey site dhoondho jahan se sabse kam metres channel ki dhalaan palatni pade.**

```text
Input   Output
5 3     5 4
2 4 5
1 2 4
3 2 6
3 4 2
5 3 1
```

Junction 5 se paani 5 se 3, 3 se 4 aur 3 se 2 jaise bane hain waise jaata hai, sirf 2 se 1 ulta hai, 4 m. Ye junctions 2 aur 4 se sasta hai.

## Samasya samjho

- Channel par kaam tabhi chahiye jab wo headworks ki taraf behta ho.
- Sirf listed sites chuni ja sakti hain.
- Kharch metres me hai, channels ki ginti me nahi.

> **Note:** Tree me har junction tak raasta tay hai, to har channel ki ek hi zaroori disha hai.

## Hal tak pahuncho

### Example 1: headworks ko ek kadam le jaana

Channels 1 se 2 (4 m) aur 3 se 2 (6 m) lo. Junction 1 se doosra channel galat hai: 6 m. 2 par jao: channel 1-2 ab andar ki taraf hai, 4 jodo, total 10. 3 par jao: channel 3-2 sahi ho gaya, 6 ghatao, total 4.

**Kyun ye example?** Ek kadam sirf ek channel badalta hai, jise haath se check kar sakte ho.

### Brute force

Har site se poora tree chalo aur galat channels jodo. 40000 sites par ye ek arab se zyada steps hain.

### Optimal

Junction 1 par root karo aur upar ki taraf point karne wale channels ki lambai jodo. Phir breadth-first order me chalo: child `x` ka kharch parent ka kharch plus `len` hai agar channel parent se child jaata hai, warna minus `len`. Sabse sasti listed site lo.

## Code likho

Input padho, `bestSite` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:headworks-site-with-least-reli-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: sabse sasta junction dhoondhna aur sites ki list bhool jana.

**Rerooting: root ko ek edge paar le jao aur sirf us edge se badalne wali cheez update karo.**
