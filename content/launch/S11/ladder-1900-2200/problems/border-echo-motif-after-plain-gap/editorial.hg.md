## Samasya

**Wo motifs gino jo theek `g` knots baad dobara bune gaye hain, zyada se zyada ek alag knot ke saath.**

```text
Input     Output
7 1       6
abcxabd
```

Ek knot wale paanch echo aur teen knot wala ek, kul 6.

## Samasya samjho

- `g` chhode gaye knots ki ginti hai, to copies `L + g` ki doori par shuru hoti hain.
- Ek knot alag ho sakta hai, copy me kahin bhi.
- Echoes start aur lambai se alag maane jaate hain.

> **Note:** `L` tay ho to sawaal un positions ka hai jahan `s[i]` aur `s[i+d]` alag hain: `L` lambai ki window me aisi zyada se zyada ek ho sakti hai.

## Hal tak pahuncho

### Example 1: ek nishaan par ginna

`L = 4` aur nishaan `p` lo. Maan lo `p` se pehle 2 knots milte hain aur phir mismatch hai, aur `p` se aage 3 knots milte hain. `p` se `x` knots pehle shuru window ke aage `4 - x` knots hain. `x` zyada se zyada 2 ho to peeche mismatch nahi, aur `4 - x` zyada se zyada 3 ke liye `x` kam se kam 1.

**Kyun ye example?** Isse dikhta hai ki ek nishaan starts ki poori range ek saath nipta deta hai.

### Brute force

Har start aur lambai ke liye dono groups compare karo. Ye lagbhag `n^3` hai, aur har lambai ke liye sliding window bhi kul 600 million steps ke aas paas hai.

### Optimal

Har `L` ke liye positions `0, L, 2L, ...` par nishaan lagao. `L` lambai ki window me theek ek nishaan hota hai, offset `x` par. Nishaan se pehle aur doosre mismatch se pehle tak ki milti lambai nikaalo, aage `f1, f2` aur peeche `b1, b2`, `L` aur `L-1` tak seemit. Peeche mismatch na ho to `x ≤ b1` aur `L - x ≤ f2`. Peeche ek ho to `b1 < x ≤ b2` aur `L - x ≤ f1`. Dono intervals hain. Saari lambaiyon me kul lagbhag `n ln n` nishaan hain.

## Code likho

Input padho, `countEchoes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:border-echo-motif-after-plain-run]]

Time complexity O(n log^2 n) hai aur extra space O(n) hai.

Aam galti: `L` knots peeche dekhna, jisse ek window do nishaanon par gin li jaati hai.

**Har `L` par ek nishaan "saari windows" ko `n / L` sawaalon me badal deta hai.**
