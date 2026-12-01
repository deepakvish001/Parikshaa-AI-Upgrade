Nagpur polytechnic ki second-year lab me Kabir aur uski team **Teer** bana rahe hain, boxes ke beech arrows banane ki ek chhoti language. Loops aur functions jodne se pehle unhe core chahiye: ek program jo Teer script padhe aur chalaye. Wo core tum likhoge.

Teer script **boxes** aur **variables** ke saath kaam karta hai. Box ke do fields hain: `val`, ek poora number, aur `next`, kisi doosre box ki taraf arrow ya `null`. Variable ek naam hai (1 se 6 chhote letters) jo kisi box ki taraf arrow rakhta hai, ya `null`. Variables kabhi khud box nahi rakhte, sirf uski taraf arrow.

Chhe tarah ke commands hain. `X` aur `Y` variable names hain aur `V` ek number hai.

| Command | Kya karta hai |
|---|---|
| `X = new V` | `val = V` aur `next = null` wala naya box banata hai. `X` ab uski taraf point karta hai. |
| `X = Y` | `X` ab usi box ki taraf point karta hai jiski taraf `Y` (ya `null` hai agar `Y` `null` hai). Koi box copy nahi hota. `Y` shabd `null` bhi ho sakta hai. |
| `X = Y.next` | `X` ab us box ki taraf point karta hai jiski taraf `Y` ka box point karta hai (shayad `null`). |
| `X.next = Y` | `X` ke box ka `next` arrow ab `Y` ke box ki taraf point karta hai. `Y` shabd `null` ho sakta hai. |
| `X.val = V` | `X` ke box ka `val` `V` ban jaata hai. |
| `print X` | `X` ke box se chain ke har box ka `val` print karta hai, `next` follow karte hue `null` tak. Agar `X` `null` hai, to shabd `null` print karta hai. |

**Script chalao aur print karo ki har `print` command kya dikhata hai.**

Script hamesha imaandaar hai: variable padhne se pehle assign hota hai, `X.next = …`, `X.val = …` me `X` aur `X = Y.next` me `Y` kabhi `null` nahi hote, aur koi command kabhi aisi arrows ki chain nahi banata jo khud par wapas aaye, to har `print` khatam hota hai.

Ek function `runScript(cmds)` likho (Python aur C me: `run_script`) jo commands ko kram se chalaye aur print hui lines lautaye (C me: print kare). Tum asli objects use kar sakte ho (Java aur Python ke variables references hain, C++ me pointers hain) ya lesson wala array pool: box `i` ke paas `val[i]` aur `next[i]` hain, aur variable ek box number rakhta hai, `null` ke liye `0`.

> **Note:** Har command se pehle poochho: "Kya ye ek **box** badalta hai, ya kisi variable ka **arrow** hilata hai?" `X.val = …` aur `X.next = …` box badalte hain, to us box ki taraf point karne wala har variable badlaav dekhta hai. `X = …` sirf `X` ko hilata hai.
