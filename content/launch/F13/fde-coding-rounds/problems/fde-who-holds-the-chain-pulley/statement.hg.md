Entries ke log se pata karo ki abhi kaunsa tool kiske paas hai, aur kis din se. **`tool_board(tools, log)` likho.**

Ek shipyard ke tool room me koi list nahi, sirf ek log hai: do aadmi do terminals par har baar entry likhte hain jab koi tool idhar-udhar hota hai.

`tools` me saare tools ke code hain; shuru me sab room me hain. `log` ki har entry ek dict hai jisme uska number `n`, `day` (poora number) aur `what` hai:

- `issue`: `tool` room se `to` wale aadmi ke paas jaata hai.
- `pass`: `tool` jiske paas hai usse seedha `to` ke paas jaata hai, bahar yard me hi.
- `return`: `tool` room me wapas aata hai.
- `scrap`: `tool` toot gaya aur room se phenk diya jaata hai. Uske baad wo kahin nahi hai.
- `undo`: entry number `of` galti se likhi gayi thi. Use aise maano **jaise wo kabhi likhi hi nahi gayi**, uske baad ki har cheez ke liye bhi.

**Rules**

1. Entries kisi bhi order me aa sakti hain; asli order `n` se hai.
2. Ek hi entry do baar aa sakti hai, usi `n` aur usi content ke saath. Wo ek baar gini jaati hai.
3. Kuch entries apne waqt par **sach ho hi nahi sakti**: aise tool ka `issue` ya `scrap` jo room me nahi hai, aise tool ka `pass` ya `return` jo kisi ke paas nahi hai, ya aisa tool jo `tools` me nahi hai. Aisi entry chhod do, aur uska number `odd` me daalo.

**Ek dict return karo**: `out`, tool se `[man, day]` (aadmi aur din), jahan `day` us entry ka din hai jisne tool is aadmi ko diya; `room`, room ke tools ki sorted list; `odd`, numbers badhte order me.
