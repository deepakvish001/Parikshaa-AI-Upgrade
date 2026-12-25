## Samasya

**Number n banane ke liye kitni sticks lagengi, ye gino.**

```text
Input   Output
2048    22
```

Number 2048 ke digits 2, 0, 4 aur 8 hain. Unki keemat 5, 6, 4 aur 7 hai, to jawab 22 hai.

## Samasya samjho

- `n` wo score hai jo dikhana hai.
- Table se har digit ki sticks ki ginti tay hai.
- Number ke aage koi zero nahi jodte.

> **Note:** Number 0 ka bhi ek digit hai, isliye wo free nahi hai.

## Hal tak pahuncho

### Example 1: teen digit ka score

315 lo. Aakhri digit 5 hai, jise 5 sticks chahiye, aur 31 bachta hai. Phir 1 ko 2 sticks, to total 7, aur 3 bachta hai. Phir 3 ko 5 sticks aur total 12.

**Kyun ye example?** Isme dikhta hai ki digits daayein se, har round me ek, nikalte hain.

### Brute force

Number ko text ki tarah padho aur har character ko table me dekho. Ye theek chalta hai, par chhupa deta hai ki number se digits kaise nikalte hain.

### Optimal

Total 0 rakho. `n % 10` ko aakhri digit lo aur switch se uski sticks chuno. Unhe jodo, phir n ko 10 se divide karo. Jab tak n 0 se upar hai dohrao, check pehle round ke baad karo taaki 0 sambhal jaaye.

## Code likho

Input padho, `stickCount` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:scoreboard-sticks-for-a-number-run]]

Time complexity O(d), d is the number of digits hai aur extra space O(1) hai.

Aam galti: `n > 0` wala saada while loop lagana. Wo score 0 ke liye 0 print karta hai.

**Zero asli input ho to aisa loop lo jo kam se kam ek baar chale.**
