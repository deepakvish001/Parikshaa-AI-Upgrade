`n` students `0` se `n − 1` numbered hain. Team ek **mask** hai jiska bit `i` `1` hota hai jab student `i` team me ho (bit `0` ki value `1`, bit `i` ki `2^i`). 3 students me mask `5` `101` hai: students `0` aur `2`. Masks `0` se `2^n − 1` tak hain.

**Theek `k` students ki har team, sabse chhote mask se bade tak print karo: mask decimal me, phir bit `0` se upar ke naam. Phir teams ki ginti print karo** (wo `C(n, k)` hai).

`countBits(mask, n)` likho, yaani bits `0` se `n − 1` me kitne `1` hain, aur `teamLine(mask, names)`, ek mask ki line (Python aur C me: `count_bits` aur `team_line`). `0` se `2^n − 1` tak har mask par loop chalao, aakhri bhi.
