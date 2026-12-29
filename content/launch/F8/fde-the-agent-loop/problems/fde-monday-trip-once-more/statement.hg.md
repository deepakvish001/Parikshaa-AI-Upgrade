Badle hue agent ko recorded tool calls par chalao, aur batao ki wo poora karta hai ya record se alag ho jaata hai.

Agent ne Monday ko houseboat ke customer ko galat price bataya, phir wo badla gaya. Kya wo ab bhi galti karega? Suppliers ko phir call nahi karna hai.

**`replay(trace, agent, changing, ignore)` likho.**

- `trace`: record, kram se, har call `{"tool": ..., "args": {...}, "answer": ...}`.
- `agent.next(None)` agent ko shuru karta hai. Wo `{"tool": ..., "args": {...}}` lautata hai. `agent.next(answer)` se use answer do, jab tak wo `{"done": text}` na lautaye.
- `changing`: wo tools jo duniya badalte hain, jaise hold.
- `ignore`: un fields ke naam jo kisi bhi gehrai par nahi gini jaati, jaise request number.

Do calls **same** hain agar tool aur args JSON ki tarah barabar hon (yaani `1` aur `true` alag hain), fields ka kram kuch bhi ho.

Changing calls record ko **sections** mein kaat-ti hain: hold se pehle ka hissa ek section hai, baad ka agla. Hold khud kisi section mein nahi hota.

1. **Changing call** record ki **agli** changing call jaisi honi chahiye. Uska answer do; ab tum agle section mein ho.
2. **Koi bhi aur call** apna answer us section ki same calls se paati hai jisme tum ho, doosri calls ke saath kisi bhi kram mein. Pehli baar pehli wali ka answer, doosri baar doosri wali ka, aur aise hi. Khatam ho jaayein to phir aakhri wali ka.
3. Aisa answer na ho to agent record se **left** ho gaya. Turant ruko.

`{"end": "done", "text": text, "not_asked": n}` **return karo**, jisme `n` un recorded calls ki ginti hai jinka answer kabhi nahi diya gaya. Ya `{"end": "left", "call": the agent's call as it made it, "recorded": r}` **return karo**, jisme `r` record ki agli changing call `{"tool": ..., "args": ...}` hai, ya `None` agar koi nahi bachi.
