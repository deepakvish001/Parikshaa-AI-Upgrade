Wo sabse chhota poora second `T` batao jab tak pager kam se kam `k` baar beep kar chuka ho.

- `n` suspects `L` metre ke gol track par cycle chalate hain; positions `0` se `L - 1`, chalne ki disha me.
- Second `0` par suspect `i` `x_i` par hai aur hamesha `v_i` metre per second se chalta hai.
- Second `0` ke baad **har baar jab do suspects ek hi point par hon** aur speeds alag hon, pager beep karta hai: har jodi ke liye ek, to teen alag speed wale ek point par teen beeps.
- Barabar speed kabhi beep nahi karti, aur second `0` ka kuch nahi ginta.
- Second `T` par hone wali beeps bhi ginti hain.

Function `kthBeep(n, L, k, x, v)` likho (Python aur C me: `kth_beep`). **`T` return karo, ya `-1` agar wo kabhi `k` baar beep na kare.**
