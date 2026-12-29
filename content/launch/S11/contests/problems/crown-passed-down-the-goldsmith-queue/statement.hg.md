`n` sunaar ek line me khade hain. Sunaar `i` ka skill `s` hai aur wo mukut me `v` gram gold work jod sakta hai. Mukut ka sabse achha route dhoondo.

**Route** sunaaron `i1 < i2 < ... < ik` se guzarta hai, `k ≥ 1`: kisi bhi ek se shuru hota hai, sirf aage walon ko jaata hai (zaroori nahi agle ko), aur kahin bhi ruk sakta hai. `i` se aage wale `j` ko dena tabhi allowed hai jab sab sach hon:

- skill neeche nahi jaata: `s_j ≥ s_i`;
- dene wale ki had: `s_j - s_i ≤ r_i`;
- lene wale ki had: `s_j - s_i ≤ d_j`.

Teen numbers lautao:

1. **route ka sabse bada total gold work**;
2. **is total wale routes ki ginti, modulo `1000000007`** (route alag hain agar unke sunaaron ke set alag hon; yahi **best routes** hain);
3. **un sunaaron ki ginti jo har best route me hain**.

Function `bestCrown(n, smith)` likho (Python aur C me: `best_crown`), jisme har sunaar `s, r, d, v` se diya gaya hai, jo teeno numbers lautaye.
