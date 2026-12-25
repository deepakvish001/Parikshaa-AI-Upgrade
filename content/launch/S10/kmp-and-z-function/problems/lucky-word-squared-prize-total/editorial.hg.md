## Samasya

**Har ticket par lucky word wali jagahon ki ginti ka square jodo.**

```text
Input   Output
8 2     106
abab
```

`abab` aur 8 letters ke liye single jagahen 80 deti hain. Overlap wale pairs sirf doori 2 par hain aur 12 dete hain, alag wala pair 1, aur pairs do baar gine jaate hain.

## Samasya samjho

- `x²` ek ticket me jagahon ke ordered pairs `(i, j)` ginta hai, `i = j` bhi.
- Sum ka kram badal kar har pair ke liye wo tickets ginte hain jinme dono jagah word hai.
- Start jagahen `n - m + 1` hain.

> **Note:** `n` 10^12 tak hai, to sirf formulas aur word ke periods hi kaam aayenge.

## Hal tak pahuncho

### Example 1: do alag periods wala word

`aabaa` lo. Iske borders `aa` aur `a` hain, to do copies 3 ya 4 jagah door shuru ho sakti hain, 1 ya 2 kabhi nahi. Dono dooriyan jodni padengi, chahe 4, 3 ka multiple nahi.

**Kyun ye example?** Isse dikhta hai ki ek period kaafi nahi; poori border chain chahiye.

### Brute force

Saare `k^n` tickets banana sirf lagbhag 20 letters tak mumkin hai.

### Optimal

`i = j` wala pair `m` letters fix karta hai, total `(n - m + 1) · k^(n - m)`. `i < j` aur `d = j - i` lo. Agar `d ≥ m`, to dono words alag hain aur `k^(n - 2m)` tickets me dono hain; `f = n - 2m + 1 > 0` ho to aise `f(f+1)/2` pairs hain. Agar `d < m`, to copies overlap par milni chahiye, yaani `d`, `p` ka period hai, aur tab `k^(n - m - d)` tickets me dono hain, `n - m + 1 - d` pairs ke liye. Periods `m` minus prefix function chain ke har border hain. Pair sum ko dugna karo.

## Code likho

Input padho, `totalPrize` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:lucky-word-squared-prize-total-run]]

Time complexity O(m log n) hai aur extra space O(m) hai.

Aam galti: `f` negative hone par door wale pairs ka formula lagana, ya `f(f+1)` ko reduce kiye bina multiply karna.

**Ginti ka square pairs par sum hai, aur overlap wale pairs sirf periods par hote hain.**
