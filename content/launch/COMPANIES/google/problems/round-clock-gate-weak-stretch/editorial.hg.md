## Samasya

**Round clock par k se kam guards wale minutes ki sabse lambi run batao.**

```text
Input    Output
20 1 3   9 5
2 6
5 9
14 3
```

Shifts milkar 14 se 19, 0 se 2 aur 2 se 8 cover karti hain. Isliye minute 9 se 13 hi ek weak stretch hai, 5 minute lamba.

## Samasya samjho

- Shift minute `s` cover karti hai, minute `e` nahi.
- `e < s` matlab shift midnight paar karti hai, aur `e == s` matlab poora din.
- Weak stretch bhi midnight paar kar sakta hai.

> **Note:** Din me ek billion minute ho sakte hain, par guards ki ginti sirf karib 80000 jagah badalti hai.

## Hal tak pahuncho

### Example 1: midnight ke upar weak stretch

`m = 24`, `k = 1` aur ek shift 5 se 20 lo. Minute 0 se 4 weak hain, aur minute 20 se 23 bhi. Round clock par ye jude hain, to ye ek hi stretch hai jo 20 se shuru hota hai aur 9 minute ka hai.

**Kyun ye example?** Seedhi line wala sweep sirf minute 0 se 5 minute batayega. Yahi case sabse zyada chhootta hai.

### Brute force

Har minute ko har shift se check karo. Ek billion minute aur 40000 shifts par ye bahut slow hai.

### Optimal

`e <= s` wali har shift ko do tukdon me kaato, `s` se `m` aur 0 se `e`. Har tukda shuru par `+1` aur end par `-1` deta hai. Events sort karo. Do padosi positions ke beech count fixed hai, isliye poora gap weak hai ya nahi. Judne wale weak gaps ek karo. Agar pehla weak tukda 0 se shuru ho aur aakhri `m` par khatam ho, aur dono alag hon, to wo ek hi stretch hain.

## Code likho

Input padho, `weakStretch` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:round-clock-gate-weak-stretch-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: `e == s` ko khaali shift samajhna, ya midnight wale do tukde jodna bhool jaana.

**Round clock par pehle seedha din sweep karo, phir jod theek karo.**
