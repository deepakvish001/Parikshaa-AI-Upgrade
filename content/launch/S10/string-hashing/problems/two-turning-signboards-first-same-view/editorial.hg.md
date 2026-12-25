## Samasya

**Wo pehla second batao jab dono ghoomti windows same text dikhayein.**

```text
Input   Output
3 4 2   7
abc
cabb
```

Second 7 par pehli ring ka start 1 aur doosri ka 3 hai, aur dono windows `bc` padhti hain. Isse pehle har second par dono texts alag hain.

## Samasya samjho

- Dono rings har second ek letter chalti hain, to starts `t mod n` aur `t mod m` hain.
- Window ring ke end ke aage shuru se chalti rehti hai.
- Jawab `n·m` ke paas, karib `4·10^10`, tak jaa sakta hai.

> **Note:** Time ke liye 64-bit lo.

## Hal tak pahuncho

### Example 1: 3 aur 5 length ki rings

Matching jodi pehli ring ka start 2 aur doosri ka start 4 ho. Chahiye `t = 2 + 3k` jisme `t mod 5 = 4`. `k = 0, 1, 2, 3, 4` se `t = 2, 5, 8, 11, 14` milta hai, aur 14 pehla hai jiska remainder 4 hai. Formula ye `k` bina try kiye nikaalta hai.

**Kyun ye example?** Isse dikhta hai ki har jodi ka ek pehla milne ka time hota hai.

### Brute force

Har second ek ek karke try karo. Lengths 200000 aur 199999 par ye `4·10^10` seconds tak hai.

### Optimal

Ring ko do baar jod kar har circular window ka hash lo. Starts `i` aur `j` wala time tabhi hai jab `g = gcd(n, m)` se dono ka remainder same ho. Tab `t = i + n·k`, aur `g` se bhaag dene par `k = (j div g - i div g)·inv(n/g)` mod `m/g`. Har start ko key do `(x div g)·inv(n/g)`. Ab `k`, `i` ki key se aage `j` ki key tak ki doori hai. Har hash group ki keys sorted rakho, aur har `i` ke liye agli key binary search se lo, ghoom kar.

## Code likho

Input padho, `firstMatch` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:two-turning-signboards-first-s-run]]

Time complexity O((n + m) log m) hai aur extra space O(n + m) hai.

Aam galti: barabar windows ki saari jodiyan try karna. Bahut si barabar windows hon to ye `10^10` jodiyan hain.

**Jab do cycles ko milna ho, ek taraf fix karo aur doosri par sabse paas wala partner poochho.**
