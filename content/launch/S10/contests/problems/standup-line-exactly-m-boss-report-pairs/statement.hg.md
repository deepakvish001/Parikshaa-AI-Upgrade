`n` agents ki line ke wo orders gino jinme theek `m` close pairs hain.

- Agent `1` head hai. Har doosra agent `i` ek boss `p[i]` ko report karta hai, `p[i] < i`.
- Saare `n` agents ek line me khade hain.
- **Close pair** do padosi hain jinme ek doosre ka direct boss hai, kisi bhi side par.

**Theek `m` close pairs wale orders gino**, modulo `998244353`. Do orders alag hain agar kisi jagah alag agent ho.

Function `countLines(n, boss, m)` likho (Python aur C me: `count_lines`) jo ye number lautaye.
