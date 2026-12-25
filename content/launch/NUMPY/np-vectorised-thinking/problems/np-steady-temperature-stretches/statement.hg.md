Lab ka ek fridge har minute apna temperature likhta hai: degree ke daswe hisson mein `n` readings. Lagataar `w` readings ka hissa **steady** hai agar uski sabse garam reading minus sabse thandi reading `d` se zyada na ho. Sample sirf steady hisse mein test ho sakta hai.

**Steady hisse gino, aur batao ki pehla kis minute se shuru hota hai.** Hisse ek doosre par overlap kar sakte hain. Minutes 1 se gine jaate hain. Agar koi steady hissa nahi, to start `-1` hai.

`steady_stretches(temps, w, d)` likho. `temps` length `n` ka NumPy integer array hai, aur `1 ≤ w ≤ n`. Do integers `(count, first_start)` return karo.
