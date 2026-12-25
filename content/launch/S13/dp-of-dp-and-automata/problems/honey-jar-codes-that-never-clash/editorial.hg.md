## Samasya

**`q`-th sabse chhota `x` dhoondho jiske saare digits same places par `p · x` ke digits se alag hain.**

```text
Input   Output
2 12    13
```

1 se 9 good hain, 10 nahi, aur 11, 12, 13 hain. To 12th code 13 hai.

## Samasya samjho

- Seal ke aage wale extra digits nahi dekhe jaate.
- Digit 0 theek hai jab carry use seal me badal deta hai.

> **Note:** Agar `p` ke ant me 1 hai, to units digits hamesha barabar hote hain.

## Hal tak pahuncho

### Example 1: `p = 6`, tens digit 1

Seal ka tens digit `6 + c` ka aakhri digit hai, jahan `c` units se aaya carry hai. Clash `c = 5` par hota hai, aur units zyada se zyada 5 bhejta hai: `6 · 9 = 54`. To 19 bura hai, jabki akela 9 good hai.

**Kyun ye example?** Isse dikhta hai ki neeche ka digit apne aage ke place ko bigaad sakta hai.

### Brute force

Jawab me 17 digits ho sakte hain, to saare codes par chalna kabhi khatam nahi hota.

### Optimal

Neeche se `L` digits ka hissa sirf apne carry se maayne rakhta hai, to har carry ke liye aise hisse gino. Aage se har carry ke liye rakho ki uske aane par saare fix digits bina clash ke rehte hain ya nahi. Naya digit `d`, `c` ko tab sweekar karta hai jab `(p·d + c) mod 10`, `d` nahi hai aur purana set `(p·d + c) / 10` ko sweekar karta hai. Branch ka size sweekar hue carries ki ginti ka jod hai.

## Code likho

Input padho, `kthCode` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:honey-jar-codes-that-never-cla-run]]

Time complexity O(D^2 · p), D = 10 is the number of digits, times the length of the code hai aur extra space O(p · length) hai.

Aam galti: carry ko sirf sabse naye digit par check karna.

**Ek taraf se gino, aur doosri taraf se allowed states ka set lekar chalo.**
