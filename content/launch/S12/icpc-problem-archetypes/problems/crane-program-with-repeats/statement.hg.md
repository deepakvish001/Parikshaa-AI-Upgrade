**Program chalao aur axes ke parallel sides wala sabse chhota rectangle batao jisme wo har cell aaye jis par crane khadi hoti hai (shuru wali bhi). Phir `q` numbers `t` me se har ek ke liye wo cell batao jahan crane theek `t` drives ke baad khadi hai** (`t = 0` matlab shuru).

Crane square grid ke cell `(0, 0)` se shuru karti hai, muh north (positive y) ki taraf. Program left se right padha jaata hai:

- `F` ek cell aage chalati hai.
- `R` 90 degree daayen ghumati hai (north se east), `L` 90 degree baayen. Ghoomne se cell nahi badalta.
- `k(body)` `body` ko theek `k` baar lagataar chalata hai. `k` ek poora number hai, aur `body` bhi ek program hai. Repeats ek ke andar ek ho sakte hain.

Function `craneProgram(program, times)` likho (Python aur C me: `crane_program`). Ye rectangle `minX, maxX, minY, maxY` lautata hai, aur uske baad har `t` ke liye diye gaye order me `x, y`.
