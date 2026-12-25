A film set has `n` light channels and the light operator saved `n` presets. `M[i][j]` is what preset `i` adds to channel `j`. It can be negative, which means dimming.

A preset is **not new** if it can be made by scaling and adding other presets. **Count how many presets are really different, and give the determinant of `M`.** The count of really different presets is the largest number of presets where none can be made from the others.

Write `preset_report(M)`. `M` is an `n × n` NumPy array of integers. Return two integers `(count, determinant)`. The determinant of an integer table is an integer.
