## Samasya

**Har party ke liye uski sadakein band hone par jude gaon ke pairs gino.**

```text
Input   Output
4 3 2   3
1 2 1   1
2 3 2
3 4 2
```

Sample 1 me party 1 band ho to 3 gaon ki chain bachti hai jisme 3 pairs hain, aur party 2 band ho to ek akeli sadak.

## Samasya samjho

- Ek baar me sirf ek party band hoti hai.
- Kisi party ki koi sadak na ho to uski ginti poore graph ki hai.
- Pairs ek baar gine jaate hain.

> **Note:** Normal DSU sadak hata nahi sakta, to hatao mat: sirf jodo aur undo karo.

## Hal tak pahuncho

### Example 1: line me teen parties

Parties 1, 2, 3 ke saath: pehle party 3 ki sadakein jodo, phir party 1 aur 2 solve karo: party 2 jodo (1 ka jawab), undo, party 1 jodo (2 ka jawab). Sab undo karo, parties 1 aur 2 jodo, aur party 3 ka jawab taiyaar.

**Kyun ye example?** Har sadak sirf lagbhag log k baar judti hai.

### Brute force

Har party ke liye groups dobara banao: k · (n + m), 30000 parties ke liye bahut slow.

### Optimal

`solve(lo, hi)` maanta hai ki `[lo, hi]` ke bahar ki parties ki har sadak judi hai. Right half jodo aur left solve karo, undo, phir left jodo aur right solve karo. Leaf ek party hai, aur abhi ki pair ginti uska jawab. Size se union trees ko chhota rakhta hai, aur har merge stack par save hota hai taaki undo ho sake.

## Code likho

Input padho, `openPairs` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:party-strike-villages-still-re-run]]

Time complexity O(m log k log n) hai aur extra space O(n + m + k) hai.

Aam galti: path compression lagana, jo aise parents badalta hai jinka undo ko pata nahi.

**Jab delete karna mushkil ho, to kaam aise lagao ki sirf jodna aur undo karna pade.**
