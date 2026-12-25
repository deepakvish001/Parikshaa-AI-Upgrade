## Samasya

**Har start ke liye expected time nikaalo jab tak float apne highest mark se d neeche ya top par na ho.**

```text
Input   Output
4 2     332748121 2
1 1
1 1
1 1
```

Mark 3 se 2 minutes lagte hain. Mark 2 se window chhodne me 2 minutes, aur 2/3 chance se float 3 par hai aur 2 aur chahiye: 10/3.

## Samasya samjho

- High mark float ke saath upar jaata hai, to neeche ki limit bhi upar jaati hai.
- Weights har mark par alag hain.
- Mark `n` par pahunchte hi experiment khatam.

> **Note:** Jab float naye high mark par pahunchta hai, to pehle ki baatein matter nahi karti.

## Hal tak pahuncho

### Example 1: n = 3, d = 2, ek start

Mark 1 ke weights 1 1 aur mark 2 ke 1 2 lo. S 0, 1, 2, 4 hai aur t 0, 0, -2, -9. 2 se float window 0 se 3 chhodta hai. Top ka chance 2/4 = 1/2 hai. Time -2 + 9 · 1/2 + 0 = 5/2 hai.

**Kyun ye example?** Mark 1 ke liye x aur mark 2 ke liye y lo: seedhi equations x = 1 + y/2 aur y = 1 + 2x/3 bhi y = 5/2 deti hain.

### Brute force

Har high mark ke liye d equations solve karo. Linear tareeke se bhi ye n · d hai, yaani divisions ke saath 600 million se zyada steps.

### Optimal

S ke increments S(i+1) - S(i) = v/u · (S(i) - S(i-1)) lo. Uska average ek minute me nahi badalta, to (low, m + 1) se top par nikalne ka chance (S(m) - S(low)) / (S(m+1) - S(low)) hai. t ke increments k(i) = v/u · (k(i-1) - 1) - 1 lo. Uska average har minute 1 ghatta hai, to exit time t(m) minus exit par t ka average hai. Phir E(m) = time + chance · E(m+1), upar se neeche.

## Code likho

Input padho, `minutesUntilAlarm` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:float-far-below-high-mark-run]]

Time complexity O(n log MOD) hai aur extra space O(n) hai.

Aam galti: s - d se n tak ek hi window lena. Neeche ki limit ring ke saath upar jaati hai.

**Walk ko naye maxima par kaato, tab har tukda ek seedhi window hai.**
