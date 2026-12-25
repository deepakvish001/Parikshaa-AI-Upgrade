## Samasya

**Saare lots ka order banao, stacking niyam maante hue, taaki sabse bada jurmana jitna ho sake chhota ho.**

```text
Input     Output
3 1       10
3 2 1
10 10 1
1 1 5
2 3
```

Lot 3, lot 2 khatam hone se pehle shuru nahi ho sakta, to wo jaldi se jaldi minute 3 par khatam hota hai, aur isme 10 lagta hi hai.

## Samasya samjho

- Lot ka jurmana sirf uske khatam hone ke time par tika hai.
- Niyam `u v` lot `u` ko ek chhupi deadline bhi deta hai.
- Sirf sabse bada jurmana ginta hai, total nahi.

> **Note:** Agar koi limit chalti hai to usse badi har limit bhi chalti hai.

## Hal tak pahuncho

### Example 1: neeche ek urgent lot

Lot A (2 minute, late cut-off) lot B (1 minute, cut-off 3) ke upar hai. Limit 0 ke liye B ko 3 tak khatam hona hai, to A ko 3 − 1 = 2 tak. A 2 par aur B 3 par khatam hota hai, to limit 0 chalti hai.

**Kyun ye example?** Isse dikhta hai ki upar wale lot ko neeche wale ki jaldi virasat me milti hai.

### Brute force

Har allowed order try karna n! orders hai, aur sets par DP ko bhi 2^n states chahiye.

### Optimal

Sabse bade jurmane `L` par binary search karo. Tab lot ko `c + L // w` tak khatam hona hai. Agar `v` ko `due[v]` tak khatam hona hai to wo `due[v] − d[v]` tak shuru hoga, isliye `u` tab tak khatam ho. Rules me `u < v` hai, to sabse bade `u` se neeche chalne par har deadline ek hi baar me tay ho jaati hai. Ab upar wale lot ki deadline neeche wale se strictly pehle hai, to deadline order niyam maanta hai. Us order me chalo aur har end time check karo.

## Code likho

Input padho, `leastWorstFine` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:stacked-sacks-smallest-worst-f-run]]

Time complexity O((n log n + m) · log(maximum fine)) hai aur extra space O(n + m) hai.

Aam galti: ready lots me apna sabse pehla cut-off wala uthana. Late cut-off wale lot ke peeche bahut urgent lot chhupa ho sakta hai.

**Deadlines ko rules ke saath peeche khiskao, phir deadline order kaafi hai.**
