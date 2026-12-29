Mangaluru ke ek shipyard ke tool room mein ye list nahi hai ki kaunsi cheez kahan hai. Sirf ek log hai: do aadmi do terminals par har baar entry likhte hain jab koi tool idhar udhar hota hai. Storekeeper Mr. D'Souza ko **abhi** board chahiye: kaunsa tool kiske paas hai, aur kis din se?

**`tool_board(tools, log)` likho.** `tools` mein saare tools ke code hain; shuru mein sab room mein hain. `log` ki har entry ek dict hai jisme uska number `n`, `day` (poora number) aur `what` hai:

- `issue`: `tool` room se `to` wale aadmi ke paas jaata hai.
- `pass`: `tool` jiske paas hai usse seedha `to` ke paas jaata hai, bahar yard mein hi.
- `return`: `tool` room mein wapas aata hai.
- `scrap`: `tool` toot gaya aur room se phenk diya jaata hai. Uske baad wo kahin nahi hai.
- `undo`: entry number `of` galti se likhi gayi thi. Use aise maano **jaise wo kabhi likhi hi nahi gayi**, uske baad ki har cheez ke liye bhi.

Log do terminals se aata hai, isliye:

- entries kisi bhi order mein aa sakti hain; asli order `n` se hai;
- ek hi entry do baar aa sakti hai, usi `n` aur usi content ke saath. Wo ek baar gini jaati hai.

Kuch entries apne waqt par **sach ho hi nahi sakti**: aise tool ka `issue` ya `scrap` jo room mein nahi hai, aise tool ka `pass` ya `return` jo kisi ke paas nahi hai, ya aisa tool jo `tools` mein nahi hai. Aisi entry chhod do, aur uska number `odd` mein daalo.

Ek dict return karo: `out`, tool se `[man, day]` (aadmi aur din), jahan `day` us entry ka din hai jisne tool is aadmi ko diya; `room`, room ke tools ki sorted list; `odd`, numbers badhte order mein.
