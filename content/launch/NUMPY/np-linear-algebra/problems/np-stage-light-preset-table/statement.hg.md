`n` light channels aur `n` saved presets hain; `M[i][j]` preset `i` channel `j` me kitna jodta hai (negative matlab dim). Koi preset **naya nahi** hai agar wo doosre presets ko scale karke aur jodkar ban sake.

**Batao kitne presets sach me alag hain, aur `M` ka determinant do.** Ye ginti wo sabse badi ginti hai jisme koi preset baaki se nahi banta.

`preset_report(M)` likho. `M` integers ka `n × n` NumPy array hai. Do integers `(count, determinant)` return karo. Integer table ka determinant integer hota hai.
