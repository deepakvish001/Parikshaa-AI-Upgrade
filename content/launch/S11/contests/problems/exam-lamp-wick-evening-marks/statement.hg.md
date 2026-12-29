Lamp ki batti ek screw se set hoti hai jis par marks `..., -2, -1, 0, 1, 2, ...` hain, aur har shaam wo ek integer mark par rehti hai. **Sabse kam total cost batao, aur marks ki ek list jiski yahi cost ho.**

- Shaam `i` par chaha hua mark `t_i` hai. Usse har ek mark ke fark ke `w_i` points kat-te hain.
- Shaam `i - 1` se shaam `i` tak mark kam se kam `lo_i` aur zyada se zyada `hi_i` badalna chahiye. Negative badlaav matlab screw neeche ghumana.
- Pehli shaam ka mark kuch bhi ho sakta hai.

Function `wickPlan(n, t, w, lo, hi)` likho (Python aur C me: `wick_plan`).
