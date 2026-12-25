## Samasya

**Months ki lambai alag ho to date mein mahine kaise jodein?**

```text
Input            Output
2                2026-02-28 2026-03-30 2026-04-30
2026-01-30 1 3   2026-07-15 2026-10-15
2026-04-15 3 2
```

30 January se teen target months February, March aur April hain. February chhota hai, isliye visit uske aakhri din hai, aur baad ki visits phir 30 use karti hain.

## Samasya samjho

- Har visit `start` se gini jaati hai, pichhli visit se nahi.
- Month end wala start month ends par hi rehta hai.

> **Note:** `Date.UTC` January ke liye month 0 leta hai aur bade month ko aage ke saalon mein le jaata hai.

## Hal tak pahuncho

### Example 1: 31 December wala start

Start `2026-12-31`, gap 2. Ye month end hai. Visit 1 month number `11 + 2 = 13` mein hai, jise `Date.UTC` February 2027 padhta hai. Month 14 ka din 0 February ka aakhri din hai, yaani 28. Visit 2 month 15 hai, April 2027, jiska aakhri din 30 hai.

**Kyun ye example?** isse agle saal mein jaana aur do chhote months dikhte hain.

### Brute force

Month lengths ki table rakho, leap year rule haath se lagao aur mahine gin kar chalo. Chalta hai, par 1900 aur 2000 wale rule mein galti aasaan hai.

### Optimal

Text ko numbers mein todo aur month se 1 ghatao. `Date.UTC(y, m + 1, 0)` month `m` ka aakhri din hai, leap year samet. Start month end hai jab uska din is lambai ke barabar ho. Visit `i` ka month index `month - 1 + gap * i` hai; uski lambai lo, din chuno, aur `toISOString().slice(0, 10)` se format karo. Sirf UTC methods use karo, to time zone ka koi asar nahi.

## Code likho

Input padho, `followUps` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * count) hai aur extra space O(1) hai.

Aam galti: 31 tarikh par `setUTCMonth` chalana aur chahe hue month ke baad wale month ki date pa lena.

**Din tab tay karo jab target month ki lambai pata ho.**
