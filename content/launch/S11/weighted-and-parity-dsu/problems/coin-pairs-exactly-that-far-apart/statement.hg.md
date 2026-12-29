`n` coins hain jinke weight pata nahi, aur `q` notes: `a b d` matlab **coin `b`, coin `a` se theek `d` mg bhaari hai** (`d` negative ho sakta hai).

- Note **takraata** hai agar pehle accept hue notes `a` aur `b` ka difference pehle se kisi doosre number par fix kar chuke hain. Wo ignore hota hai; baaki har note accept hota hai.
- Do alag coins ka pair **certain** hai agar accepted notes unke weights ka difference fix karte hain, aur wo `T` ya `-T` hai.

**Har note ke baad certain pairs ki ginti print karo.** `x`, `y` aur `y`, `x` ek hi pair hai.

Function `pairCounts(n, T, notes)` likho (Python aur C me: `pair_counts`) jo har note ke liye ek number lautaye.
