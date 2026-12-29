There are `n` light channels and `n` saved presets; `M[i][j]` is what preset `i` adds to channel `j` (negative means dimming). A preset is **not new** if it can be made by scaling and adding other presets.

**Count how many presets are really different, and give the determinant of `M`.** That count is the largest number of presets where none can be made from the others.

Write `preset_report(M)`. `M` is an `n × n` NumPy array of integers. Return two integers `(count, determinant)`. The determinant of an integer table is an integer.
