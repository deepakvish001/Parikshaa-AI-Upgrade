Har sawaal ke liye wo sabse chhota level batao jis par posts `a` aur `c` ek hi group me hon aur group lit ho.

- `n` posts hain. Post `i` ka power balance `b[i]` hai (positive: extra power; negative: aur chahiye).
- `m` cables hain. Cable `j` `u` aur `v` ko jodti hai, rating `w`.
- Level `x` par `w ≤ x` wali **har** cable on. On cables se jude posts (seedhe ya doosron ke through) ek **group** banate hain aur power share karte hain.
- Group **lit** hai agar balances ka sum `0` ya zyada ho. Bada level zaroorat wale posts jod sakta hai, to lit group lit na rahe.

`q` alag sawaal `a c` hain. **Har ek ke liye sabse chhota level `x ≥ 0` batao jahan `a` aur `c` ek lit group me hon, na ho to `-1`.**

Function `firstLevels(b, cables, asks)` likho (Python aur C me: `first_levels`) jo `q` jawab kram me lautaye.
