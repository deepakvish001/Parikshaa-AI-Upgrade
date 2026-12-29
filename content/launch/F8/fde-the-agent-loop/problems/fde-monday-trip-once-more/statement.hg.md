Monday ko ek houseboat operator ke agent ne customer ko galat price bataya. Uske baad agent badla gaya, aur maalik poochhta hai: "Monday ki chat par kya wo ab bhi galti karega?" Suppliers ko phir call nahi kar sakte: prices badal gaye hain, aur doosra hold paise lega. Par Monday ki har tool call record hui thi.

**`replay(trace, agent, changing, ignore)` likho.** `trace` record hai, kram se, har call `{"tool": ..., "args": {...}, "answer": ...}`. `agent.next(None)` agent ko shuru karta hai; wo `{"tool": ..., "args": {...}}` lautata hai, aur tum `agent.next(answer)` se use answer dete ho, jab tak wo `{"done": text}` na lautaye.

Do calls **same** hain agar tool aur args JSON ki tarah barabar hon (yaani `1` aur `true` alag hain), fields ka kram kuch bhi ho. Jin fields ka naam `ignore` mein hai, jaise request number, wo kisi bhi gehrai par nahi gini jaati.

`changing` wale tools duniya badalte hain. Wo record ko **sections** mein kaat-te hain: hold kisi section mein nahi hota, usse pehle ka hissa ek section hai aur baad ka agla. Hold ke baad poochhi price wo nahi jo pehle thi.

- **Changing call** record ki **agli** changing call jaisi honi chahiye. Tab uska answer do, aur ab se tum agle section mein ho.
- **Koi bhi aur call** apna answer us section ki same calls se paati hai jisme tum ho, doosri calls ke saath kisi bhi kram mein. Pehli baar pehli wali ka answer, doosri baar doosri wali ka, aur aise hi; khatam ho jaayein to phir aakhri wali ka.
- Aisa answer na ho to agent Monday ke raaste se **left** ho gaya. Turant ruko: koi nahi jaanta ki supplier kya kehta.

`{"end": "done", "text": text, "not_asked": n}` return karo, jisme `n` un recorded calls ki ginti hai jinka answer kabhi nahi diya gaya. Ya `{"end": "left", "call": the agent's call as it made it, "recorded": r}` return karo, jisme `r` record ki agli changing call `{"tool": ..., "args": ...}` hai, ya `None` agar koi nahi bachi.
