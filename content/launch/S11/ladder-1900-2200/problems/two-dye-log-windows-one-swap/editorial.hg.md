## Samasya

**Same length ke do hisson ke liye batao ki mixtures barabar hain, ek boond se alag hain (aur kaun se colours), ya dono nahi.**

```text
Input         Output
6 4           1 3
1 2 3 3 2 4   0 0
1 3 3         -1 -1
2 4 2         1 4
1 3 2
1 5 2
```

Pehle check me codes ke jod 6 aur 8 hain, aur squares ke jod 14 aur 22. Fark -2 aur -8 se `x + y = 4`, to `x = 1`, `y = 3`.

## Samasya samjho

- Boondon ka kram matter nahi karta, sirf har colour ki ginti.
- Pair ordered hai: `x` pehle hisse se jaata hai aur `y` usme aata hai.
- `-1 -1` baaki har case ke liye hai.

> **Note:** Codes ke jod akele kabhi barabari saabit nahi karte, kyunki alag mixtures ke jod same ho sakte hain.

## Hal tak pahuncho

### Example 1: do jodon ko dhokha dene wala case

`{1, 5, 6}` aur `{2, 3, 7}` ka jod 12 aur squares ka jod 62 hai, lekin ek bhi colour common nahi. Jo sirf in do jodon par bharosa kare wo `0 0` bolega, jabki sahi jawab `-1 -1` hai.

**Kyun ye example?** Isse dikhta hai ki teesra random check kyun chahiye.

### Brute force

Har check me dono hisson ke colours gino. Ye `O(q · len)` hai, lagbhag 1.5 billion steps.

### Optimal

Code, uske square, aur har colour ke random 64-bit weight ke prefix sums rakho. Check ke liye fark `d1`, `d2`, `h` lo. Agar sirf `x` ki jagah `y` aaya hai, to `d1 = x - y` aur `d2 = x² - y²`, to `x + y = d2 / d1`. Isse ek hi candidate milta hai, aur `h` ko `w[x] - w[y]` hona chahiye. `d1` 0 ho to achha case sirf barabar mixtures hai, jisme `d2 = 0` aur `h = 0` chahiye.

## Code likho

Input padho, `compareWindows` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:two-dye-log-windows-one-swap-run]]

Time complexity O(n + q) hai aur extra space O(n) hai.

Aam galti: random check ke bina codes aur squares ke jod par bharosa karna, ya square ko 32 bits me overflow hone dena.

**Exact jodon se gayab cheezon ka andaza lagao, aur random weights se use saabit karo.**
