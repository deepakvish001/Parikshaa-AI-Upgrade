## Samasya

**Har wo line batao jise hatane par bacha ledger kisi minutes se sahi ho.**

```text
Input   Output
3 2 7   1 3
1 0 2
0 1 3
0 0 6
```

Pehli do lines dono parts ke minutes tay karti hain. Teesri me parts nahi par 6 minute hain, to sirf use hatane se kaam banta hai.

## Samasya samjho

- System theek tab namumkin hai jab lines ke kisi mix me counts zero aur total non-zero ho.
- Line `i` hatana matlab line `i` use karne wale mix band.
- Consistent ledger kisi bhi deletion ke baad consistent rehta hai.

> **Note:** Suspects bahut, ek ya zero ho sakte hain.

## Hal tak pahuncho

### Example 1: do lines jo takraati hain

Modulo 7 me lines `x = 2` aur `x = 5`. Ghatane par counts zero aur total 3 aata hai. Dono lines use hui, to kisi ek ko hatane se takraav khatam.

**Kyun ye example?** Elimination ke baad takraav ek hi row me dikhta hai, phir bhi dono lines suspect hain.

### Brute force

Har line hata kar dobara solve karo. Ye cubic elimination 200 baar dohraata hai.

### Optimal

Extra columns ke saath eliminate karo jo batayein ki row me har line kitni hai. Saare counts zero wali rows bekaar mixes ka basis hain; unka total `t` aur line `i` ka use `y[i]` maano. Line `i` hatane ke baad sirf `y[i] = 0` wale mix bachte hain, aur har ek ka total 0 hona chahiye. Ye theek tab sach hai jab `t = c · y[i]` ek hi `c` ke liye ho. Non-zero total wali zero row se `c` lo, aur baaki zero rows test karo.

## Code likho

Input padho, `suspectLines` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:one-mistyped-cutting-ledger-li-run]]

Time complexity O(m · n · (n + m)) hai aur extra space O(m · (n + m)) hai.

Aam galti: sirf ek contradiction dekhna. Doosra alag contradiction pehle ke saare suspects hata sakta hai.

**Takraav rows ke combinations me rehta hai, to combinations record karo.**
