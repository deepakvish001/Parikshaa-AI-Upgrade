## Samasya

**Kaunsi class k threads mein stamp ghumati hai, bina ink walon ko chhodkar aur har r stamps par direction ulta kar?**

```text
Input   Output
2 0     1 2 1 2 2
2 3
```

Do helpers aur `r = 0` ke saath baari 1, 2, 1, 2 jaati hai. Phir helper 1 ki ink khatam, to aakhri baari helper 2 ke paas rehti hai.

## Samasya samjho

- Bina ink wale helper ko `false` milta hai aur uska thread khatam ho jaata hai.
- Stamps sab helpers ko milakar gine jaate hain, isliye `r` sabko ginta hai.
- Baari sirf usi ko jaaye jiske paas abhi ink hai.

> **Note:** saare `k` threads ek hi monitor par sote hain, isliye ek ko jagana kaafi nahi.

## Hal tak pahuncho

### Example 1: direction ka ulatna

Teen helpers lo, har ek ke do stamps, `r = 2`. Helper 1 stamp lagata hai, phir helper 2. Do stamps hue, direction ulta: agla helper 1. Phir baari neeche helper 3 par jaati hai. Chaar stamps hue, direction phir upar, aur helper 3 ke baad helper 1 (ink khatam) ko chhodkar helper 2 aata hai.

**Kyun ye example?** isme direction ulatna aur khaali seat chhodna dono dikhte hain.

### Brute force

Ek position variable wala loop yahi list de deta. Threads ke saath position shared `turn` ban jaati hai, aur har thread ko apne number ka wait karna padta hai.

### Optimal

`stamp` ko `synchronized` banao. Ink khatam ho to `false`. Warna `while` loop mein wait karo jab tak `turn` `id` na ho. Stamp lagao, ink ghatao, stamp gino aur ginti `r` ka multiple ho to direction ulto. `Math.floorMod` se zyada se zyada `k` kadam chalkar ink wali agli seat dhundho, phir `notifyAll()`. Har stamp par zyada se zyada `k` kadam.

## Code likho

Ek `StampRing` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(S * k) hai aur extra space O(k) hai.

Aam galti: `notify()` call karna. Wo koi ek waiter jagata hai; wo agla na ho to phir so jaata hai aur sahi helper kabhi nahi jaagta.

**Jab waiters alag cheezon ka wait karein, sabko jagao aur har ek khud check kare.**
