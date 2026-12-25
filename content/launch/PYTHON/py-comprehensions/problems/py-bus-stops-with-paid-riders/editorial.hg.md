## Samasya

**Kis kis alag stop par kisi ne kaafi kiraya diya?**

```text
Input      Output
4 10       2
Depot 15   depot
depot 20   park
Market 0
park 10
```

Do tickets depot ko do spellings mein likhte hain, to wo ek stop hai. Market bahar hai kyunki uska kiraya 0 hai. Park andar hai kyunki 10, 10 se kam nahi.

## Samasya samjho

- Stop ke liye ek achha ticket kaafi hai.
- Jo spellings sirf case mein alag hain wo ek stop hain.
- Set ka koi order nahi, isliye program print se pehle sort karta hai.

> **Note:** khali set `set()` likhte hain, `{}` khali dictionary hai; bina match wali comprehension phir bhi set deti hai.

## Hal tak pahuncho

### Example 1: do spellings, ek sasta stop

`min_fare = 8` aur tickets `Gate 9`, `gate 12`, `Lake 3` lo. Pehla pass hota hai aur `gate` judta hai. Doosra pass hota hai aur phir `gate` daalta hai, jisse kuch nahi badalta. `Lake` fail hota hai. Set `{'gate'}` hai.

**Kyun ye example?** isse dikhta hai ki pehle lower karne se hi dono gate ek bante hain.

### Brute force

Ek list rakho aur har pass hone wale ticket ke liye append se pehle `name not in stops` check karo. Check poori list par chalta hai, to `n` tickets aur `s` stops par kharcha `n * s` jaisa badhta hai.

### Optimal

Set har value ek baar rakhta hai aur use jaldi dhoond leta hai. Set comprehension mein curly braces ke andar ek expression hota hai: yahan `stop.lower()`. Loop `stop, fare` unpack karta hai, aur `if` `min_fare` ya zyada wale kiraye rakhta hai. Lower karna value ke set mein jaane se pehle hota hai, isliye set spellings ko ek pehchaan leta hai.

## Code likho

Input padho, `paid_stops` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n + s log s) hai aur extra space O(s) hai.

Aam galti: set banane ke baad lower karna, ya bilkul na karna, jisse ek stop do baar ginta hai.

**Pehle value saaf karo, phir repeats set ko hatane do.**
