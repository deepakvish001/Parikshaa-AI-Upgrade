**`CounterPanel` ko teen hisson se dobara banao jo use bahar se diye jaate hain, aur uske calls wahi rakho.**

Bank mein log token lete hain aur counter ke bulane tak rukte hain. Starter ka panel teeno kaam khud karta hai: line, bulaye gaye tokens ka board aur ginti. Ab branches ko alag line aur alag board chahiye.

Teen interface diye hue hain:

- `Line`: `join(token, kind)`, aur `next()`, jo agla token nikaal kar deta hai, ya `0` jab koi nahi ruka.
- `Board`: `show(counter, token)` aur `text()`.
- `Tally`: `add(counter)` aur `count(counter)`.

Har ek ki ek class likho, aur panel:

- `ArrivalLine()`: jo pehle aaya, wo pehle. Kind se farak nahi padta.
- `LastCallsBoard(size)`: `text()` sabse naye calls `counter:token` ke roop mein deta hai, naya pehle, space se jude, zyada se zyada `size`, aur ek bhi na ho to `-`. **Har counter wahan ek hi baar hota hai**: uska naya call purane ko hata deta hai.
- `CounterTally()`: har counter ne kitne token bulaye, jisne koi nahi bulaya uske liye `0`.
- `CounterPanel(line, board, tally)`:
  - `take(kind)` token 1, 2, 3, … deta hai, token ko line mein daalta hai aur use return karta hai.
  - `call(counter)` line ka agla token deta hai aur pehle board ko, phir tally ko batata hai. Koi na ruka ho to `0` deta hai, aur board aur tally ko kuch pata nahi chalta.
  - `board()` board ka text deta hai, `served(counter)` tally ki ginti.

Program ke paas apne hisse bhi hain: `SeniorLine`, jo seniors ko pehle bulata hai, aur `LoudBoard`, jo har `show` print karta hai. Wo kai panel ek saath chalata hai, aur unka kuch bhi saajha nahi.
