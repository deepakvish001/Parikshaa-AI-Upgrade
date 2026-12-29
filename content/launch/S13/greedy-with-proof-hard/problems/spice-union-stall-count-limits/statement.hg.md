**Saare rules maante hue bheje gaye stalls ka sabse bada kul gain batao.** `n` offices ek tree me hain. Office `1` head office hai; har doosre office `v` ka parent `p_v < v` hai. Office ka **area** wo khud aur uske neeche ke saare offices hain.

- Har office **ek** stall bhejta hai ya koi nahi. Office `v` ka stall `g_v` hazaar rupaye laata hai, jo negative bhi ho sakta hai.
- `m` rules hain. Rule `(v, lo, hi)`: `v` ke area se stalls ki ginti kam se kam `lo` aur zyada se zyada `hi`. Ek office ka zyada se zyada ek rule.

Koi chunav saare rules na maane to wo batao.

`bestStalls(n, parent, gain, lo, hi)` likho (Python aur C me: `best_stalls`) jo sabse bada total lautaye, ya constant `NO_PLAN` jab koi sahi chunav na ho. Bina rule wale office ka `lo = 0` aur `hi = n` hai.
