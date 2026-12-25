## Samasya

**Wo runs gino jinme zyada se zyada ek reading kaatne ke baad farak `D` tak ho.**

```text
Input       Output
5 2         12
4 5 9 4 1
```

Shuru me khatam hone wale runs me akeli 9 kaati ja sakti hai, to sab safe hain. Aakhri 1 doosri ajeeb reading hai, aur ek kaat dono ko nahi sambhalta.

## Samasya samjho

- 1 ya 2 readings wala run hamesha safe hai.
- Kaatne se ek reading hatti hai, us value ki saari readings nahi.
- Ginti 5 billion ke paas ja sakti hai, isliye 64 bits chahiye.

> **Note:** Agar run safe hai to uske andar ka har run bhi safe hai: wahi kaat rakho, ya zaroorat hi nahi.

## Hal tak pahuncho

### Example 1: ek unchi aur ek nichi galti

`D = 1` aur readings 3 3 9 3 0 lo. Run `3 3 9 3` 9 kaat kar safe hai. 0 jodne par toot-ta hai: 9 kaatne par 0 aur 3 bachte hain, 0 kaatne par 3 aur 9. To left end tab tak badhta hai jab tak run `3 0` na ho jaaye, jo pehla safe run hai.

**Kyun ye example?** Isme dono taraf ek ajeeb reading hai, unchi bhi aur nichi bhi, to ek kaat dono ke liye kabhi kaafi nahi.

### Brute force

Har run ko sort karke check karo. Runs lagbhag 5 billion hain, to ye khatam nahi hoga.

### Optimal

Har right end ke liye safe left ends ek hi block hote hain, aur wo sirf aage badhta hai. Kaatna tabhi kaam ka hai jab sabse badi ya sabse chhoti reading hate. To window safe hai agar doosri sabse badi minus sabse chhoti `D` tak ho, ya sabse badi minus doosri sabse chhoti `D` tak ho. Window ka ek max heap aur ek min heap rakho, purani jagahon ko top par aane par fenko, aur dono ke top do padho. Window ki length jawab me jodo.

## Code likho

Input padho, `safeRuns` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:mess-cold-room-one-bad-reading-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: doosri sabse badi alag value lena. Do barabar unchi readings me se sirf ek kaati ja sakti hai.

**Jab ek exception allowed ho, to har taraf ki do sabse extreme values rakho.**
