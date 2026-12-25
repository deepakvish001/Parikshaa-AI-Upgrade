## Samasya

**Ek hi paise ko bina loop ke do alag tareekon se kaise round karte hain?**

```text
Input     Output
1         4 4
2 2       11 11
110 320
1010 75
```

Sample 1 mein worker 0 ke bills 1.10 aur 3.20 rupaye ke hain. HR unhe 1 aur 3 banata hai aur 4 paata hai. Bank unhe jodkar 4.30 karta hai aur ek hi baar round karke wahi 4 deta hai; dono desks hamesha aise sehmat nahi hoti.

## Samasya samjho

- Tie rule tabhi kaam aata hai jab theek 50 paise bachte hain.
- Jodne se pehle aur baad mein round karne se total alag ho sakta hai.

> **Note:** `np.round` school wala rule use nahi karta. Aadha even padosi par jaata hai.

## Hal tak pahuncho

### Example 1: 2.50 rupaye ke do bills

250 aur 450 paise ke bills lo. HR unhe 3 aur 5 banata hai aur 8 paata hai. Bank pehle jodkar 700 karta hai, jo theek 7 rupaye hai, to uska jawab 7 hai. Har bill par `np.round` chalane se 2 aur 4, total 6 aata, jo dono mein se koi nahi hai.

**Kyun ye example?** order ya tie rule ka ek chhota faisla total ko poore ek rupaye se khiska deta hai.

### Brute force

Workers aur bills par loop chalao, 100 se `divmod` karo, aur har tie ko `if` se tay karo. Ye sahi hai, par har bill par saada Python kaam hota hai.

### Optimal

HR ke liye `(paise + 50) // 100` aadha rupaya jodkar floor karta hai, jo negative numbers par bhi sahi chalta hai, aur `sum(axis=1)` har row jodta hai. Bank ke liye pehle paise jodo, 100 se divide karo aur `np.round` chalao. Aadha float mein exact rehta hai, isliye tie sahi pehchana jaata hai. Result ko `int64` mein badlo.

## Code likho

Input padho, `claim_totals` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(t * m * n) hai aur extra space O(m * n) hai.

Aam galti: round karne ke liye `astype(np.int64)` use karna. Wo zero ki taraf kaatta hai, to -1.9 rupaye ka refund -1 ban jaata hai.

**Jo function chalate ho uska tie rule jaano, aur tay karo ki round jodne se pehle hoga ya baad mein.**
