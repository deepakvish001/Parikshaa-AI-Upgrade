## Samasya

**Gino board ka mark kitni baar badla aur aakhri mark batao.**

```text
Input                     Output
6 3                       3 157
150 152 153 154 157 155
```

Mark 150 se shuru hota hai. 152 bahut paas hai. 153, 3 upar hai, to likha jaata hai. 157, 153 se 4 upar hai, to likha jaata hai. Kul 3 marks, aakhri 157.

## Samasya samjho

- `d` sabse chhoti badhat hai jo board badalti hai.
- Pehla jump bina kisi check ke likha jaata hai.
- Ginti me wo pehla mark bhi shamil hai.

> **Note:** Chhota jump board ko kabhi nahi hilata, chahe kai chhoti badhat ek ke baad ek aayein.

## Hal tak pahuncho

### Example 1: dheere dheere chadhna

d = 5 aur jumps 20, 23, 24, 25, 27 lo. Board par 20 hai. 23 aur 24, 5 se kam upar hain. 25 theek 5 upar hai aur likha jaata hai. 27, 25 se sirf 2 upar hai. Jawab 2 marks, aakhri 25.

**Kyun ye example?** Har baar badhat chhoti hai, phir bhi purane mark ke muqable wo jud jaati hai.

### Brute force

Har likhe jump ke baad baaki list me pehla kaafi ooncha jump dobara dhoondo. Sabse bure case me n = 80000 ke liye karib n^2 steps.

### Optimal

Jump ka faisla sirf board ka mark karta hai. Isliye `mark` aur `count` rakho. Pehle jump se shuru karo. Har agle jump ke liye agar `jump - mark >= d` ho, to `mark` badlo aur 1 jodo. Ek hi pass, aur kuch store nahi karna. Ghatao ya 64-bit type use karo, kyunki `mark + d`, 2^31 − 1 se aage ja sakta hai.

## Code likho

Input padho, `boardMarks` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:high-jump-marks-on-the-board-run]]

Time complexity O(n) hai aur extra space O(1) besides the input hai.

Aam galti: board ke mark ki jagah pichhle jump ya sabse oonche jump se compare karna.

**Pehchano rule kis ek value se compare karta hai, aur wahi rakho.**
