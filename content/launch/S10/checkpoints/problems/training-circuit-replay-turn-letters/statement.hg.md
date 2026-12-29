Batao ki udaye gaye letters circuit se ban sakte hain ya nahi, aur kis checkpoint se.

- Loop me `n` checkpoints `0` se `n - 1`. `plan` me udaan ke kram me `L` (left), `R` (right) ya `S` (seedha).
- `flown` me `n` letters. Cadet ne **kisi bhi** checkpoint se shuru kiya ho sakta hai, aur **ulti taraf** bhi: checkpoints ulte kram me, har left right aur har right left.

**Jawab do:**
- `F k` agar seedha, checkpoint `k` se;
- `B k` agar ulta, checkpoint `k` se (`k`, `k - 1`, `k - 2`, … ghoomte hue);
- `NO` agar koi nahi.

Forward chale to sabse chhote `k` ke saath `F`. Forward kabhi na chale tabhi sabse chhote `k` ke saath `B`.

Function `matchCircuit(plan, flown)` likho (Python aur C me: `match_circuit`) jo ye text lautaye.
