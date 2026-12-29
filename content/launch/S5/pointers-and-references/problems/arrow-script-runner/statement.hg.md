**Boxes aur variables par commands ki script chalao, aur har `print` command jo dikhata hai wo print karo.** **Box** me number `val` aur arrow `next` (box ya `null` par) hota hai. **Variable** (1 se 6 small letters) box ka arrow ya `null` rakhta hai, khud box kabhi nahi. `X`, `Y` variables hain aur `V` number.

| Command | Kya karta hai |
|---|---|
| `X = new V` | `val = V` aur `next = null` wala naya box banata hai. `X` us par point karta hai. |
| `X = Y` | `X` usi box par jis par `Y`. Box copy nahi hota. `Y`, `null` bhi ho sakta hai. |
| `X = Y.next` | `X` us box par jis par `Y` ka box point karta hai (`null` bhi ho sakta hai). |
| `X.next = Y` | `X` ke box ka `next` `Y` ke box par. `Y`, `null` bhi ho sakta hai. |
| `X.val = V` | `X` ke box ka `val` `V` ban jaata hai. |
| `print X` | `X` ke box se `next` follow karke har box ka `val`; `X` `null` ho to `null`. |

Variable padhne se pehle assign hota hai; `X.next = …` aur `X.val = …` ka `X`, aur `X = Y.next` ka `Y`, kabhi `null` nahi; aur koi chain loop nahi banati.

`runScript(cmds)` function likho (Python aur C me: `run_script`) jo commands order me chalaye aur print hui lines lautaaye (C me: print kare). Asli objects use karo, ya array pool: box `i` ke `val[i]` aur `next[i]`, aur variable box number rakhta hai, `null` ke liye `0`.

> **Note:** `X.val = …` aur `X.next = …` box badalte hain, isliye us box wala har variable badlaav dekhta hai. `X = …` sirf `X` ko hilata hai.
