Ek film set par `n` light channels hain aur light operator ne `n` presets save kiye hain. `M[i][j]` hai preset `i` channel `j` mein kitna jodta hai. Ye negative bhi ho sakta hai, yaani dim karna.

Koi preset **naya nahi** hai agar wo doosre presets ko scale karke aur jodkar ban sakta hai. **Batao kitne presets sach mein alag hain, aur `M` ka determinant do.** Alag presets ki ginti wo sabse badi ginti hai jisme koi preset baaki se nahi banta.

`preset_report(M)` likho. `M` integers ka `n × n` NumPy array hai. Do integers `(count, determinant)` return karo. Integer table ka determinant integer hota hai.
