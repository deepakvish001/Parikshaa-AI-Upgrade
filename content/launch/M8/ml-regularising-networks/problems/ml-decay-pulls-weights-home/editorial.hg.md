## Samasya

**Har array ke liye ek momentum step karo aur sirf matrices ko 0 ki taraf kheencho.**

```text
Input                   Output
1                       5.70000000 -3.24000000
2 0.500 0.500 0.200 2   7.50000000 -4.00000000
2 1 2
10.00 -4.00
2.00 0.00
1 2
10.00 -4.00
2.00 0.00
```

Dono arrays mein wahi numbers hain, par pehla matrix hai. Do steps ke baad wo 5.7 par hai aur bias 7.5 par; beech ka farq khinchaav hai.

## Samasya samjho

- Faisla dimensions ki ginti se hota hai, entries ki ginti se nahi.
- Khinchaav step se pehle wala weight leta hai.
- Velocity mein sirf gradients rehte hain.

> **Note:** Bias sirf output ko khiskata hai aur scale sirf use failaata hai. Unhe 0 ki taraf kheenchne se fit bigadta hai aur model saral nahi hota.

## Hal tak pahuncho

### Example 1: ek weight jise gradient nahi milta

Weight 8, gradient 0, `lr` 0.5, `decay` 0.5. Har step ek chauthai ghatata hai: 8, 6, 4.5. k steps ke baad wo 8 guna 0.75 ki power k hai. Bias ab bhi 8 hota.

**Kyun ye example?** Gradient na ho to khinchaav akela dikhta hai: ek hi factor se lagataar ghatna.

### Brute force

Har number ke liye dono formulas dohrao. Ye sahi hai, par lakhon weights par Python loops dheeme hain.

### Optimal

Teeno lists par saath chalo. Nayi velocity nikalo. `ndim` 2 ho to decay lo, warna 0. `lr` guna velocity aur `lr` guna decay guna purana weight ek hi line mein ghatao, jisse naya array banta hai.

## Code likho

Input padho, `pull_step` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(numbers) hai aur extra space O(numbers) hai.

Aam galti: Khinchaav ko gradient mein jod dena. Pehla step sahi dikhta hai, par velocity use yaad rakhti hai aur baad ke steps mein dohrati hai.

**Gradient velocity se hokar jaata hai, khinchaav seedha weight par.**
