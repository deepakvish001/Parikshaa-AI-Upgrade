## Samasya

**Batao har tarah ka job khud kitne minute chala.**

```text
Input       Output
2 4         3 4
0 start 0
1 start 2
1 end 5
0 end 6
```

Job 0 minute 0 se 6 tak hai, saat minute, aur usme se 4 job 1 le leta hai, to job 0 ke 3 bachte hain.

## Samasya samjho

- Start apne minute ke shuru me hota hai, end apne minute ke ant me.
- Sirf sabse baad me shuru hua adhoora job chal raha hota hai.
- Ek hi job number apne andar bhi aa sakta hai.

> **Note:** Logs nested hain, isliye jo job khatam hota hai wo hamesha upar wala hota hai.

## Hal tak pahuncho

### Example 1: ek job do baar roka gaya

Job A minute 0 se 9 tak chalta hai. B minute 2 se 3 leta hai aur C minute 6. A ke kul 10 minute hain, B ne 2 aur C ne 1 liya, to A ke apne 7.

**Kyun ye example?** Ek run me do break us solution ko pakadte hain jo sirf ek yaad rakhta hai.

### Brute force

Har start ko end se jodo, phir har run ke andar wale runs saare runs me dhundo. 25000 runs par ye karodon checks hain.

### Optimal

Adhoore jobs ka stack aur `last` rakho, yaani pehla moment jo abhi kisi ko nahi diya. `t` par start ho to upar wale ko `t - last` do, naya job push karo aur `last = t`. `t` par end ho to upar wale ko `t + 1 - last` do, pop karo aur `last = t + 1`.

## Code likho

Input padho, `selfTimes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-railway-shunting-job-t-run]]

Time complexity O(m) hai aur extra space O(m) hai.

Aam galti: End minute ka `+ 1` bhoolna, ya har job number ka ek hi start time rakhna, jo tab toot-ta hai jab job khud ko bulaye.

**Do log lines ke beech ka time upar wale ke khate me daalo.**
