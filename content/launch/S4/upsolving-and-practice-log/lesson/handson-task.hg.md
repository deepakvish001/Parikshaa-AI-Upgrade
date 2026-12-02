Tum apne upsolves ka hint log rakhte ho: har problem ke liye wo minute (jab se problem shuru kiya tab se gine hue) jin par tumne har hint khola. Log ko is lesson ke hint-ladder niyam par jaancho.

**Niyam:** hint 1 sirf minute 20 ya uske baad, aur har agla hint apne se pichhle hint ke kam se kam 15 minute baad.

**Har problem ke liye 1 line print karo; phir print karo ki kitne problems ne niyam toda.**

Input me pehli line par T hai (1 ≤ T ≤ 100). Phir T lines aati hain, har problem ki 1: ek naam (1 se 20 characters: chhote letters, digits aur `-`), hints ki ginti k (0 ≤ k ≤ 6), aur k minute t_1 ≤ t_2 ≤ ... ≤ t_k (0 ≤ t_i ≤ 1000).

Output ki har line in 3 roopon me se 1 hoti hai:

```text
lamp-grid: no hints
tower-sum: ok (hints: 2)
bus-queue: hint 1 too early (gap 12, need 20)
```

Hint 1 ka gap uska apna minute hai. Hint i ka gap, i ≥ 2 ke liye, uska minute minus hint i - 1 ka minute hai. Hint 1 ke liye theek 20 ka gap, ya baad me theek 15 ka, theek hai. Sirf **pehla** hint batao jisne niyam toda, hint 1 ke liye need 20 aur baad ke kisi bhi hint ke liye need 15 ke saath. Aakhri line `too early: R of T` hai, jahan R un problems (hints nahi) ki ginti hai jinhone niyam toda.

3 problems `tower-sum 2 25 45`, `bus-queue 1 12` aur `lamp-grid 0` ke liye output upar ki 3 lines aur phir `too early: 1 of 3` hai. `coin-split 3 30 38 60` me hint 2 hint 1 ke sirf 8 minute baad aaya, to uski line `coin-split: hint 2 too early (gap 8, need 15)` hai.

Starter input padhta hai; jaanch aur output tum bharo. C++ aur Java dono ka version hai, same tests ke saath.
