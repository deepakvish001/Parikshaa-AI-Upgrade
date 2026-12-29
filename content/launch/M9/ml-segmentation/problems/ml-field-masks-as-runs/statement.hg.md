0/1 masks ko **runs** mein aur wapas badlo, aur do masks ko sirf unki runs se compare karo.

Mask **column by column** padho (har column upar se neeche). Barabar values ke har stretch ki length likho; pehla number **0s** ginta hai, phir 1s, phir 0s, baari baari. Pehla pixel 1 ho to pehla number `0`. Jaise rows `0 1 1` aur `0 1 0`, `0 0 1 1 1 0` padhi jaati hain, runs `2 3 1`.

**Teen functions likho.**

1. `to_runs(mask)`: `mask` `(H, W)`. Uski runs 1-D array mein return karo. Sirf pehla number `0` ho sakta hai; runs aakhri asli stretch par khatam hoti hain.
2. `to_mask(runs, H, W)`: `(H, W)` ka 0/1 mask return karo.
3. `compare_runs(a, b)`: **same** size ke do masks ki run arrays. Pehle mein 1s, doosre mein, dono mein kitne hain, aur

$$\text{IoU} = \frac{\text{pixels that are 1 in both}}{\text{pixels that are 1 in at least one}}$$

return karo, jo kisi mein 1 na ho to `1` hai.

`to_mask` aur `compare_runs` ko di gayi runs mein `0` **kahin bhi** ho sakta hai (`3 0 2` paanch 0s hain). `compare_runs` ke masks mein $10^{12}$ pixels ho sakte hain, unpack karne ke liye bahut zyada. Inputs ko mat badalna.
