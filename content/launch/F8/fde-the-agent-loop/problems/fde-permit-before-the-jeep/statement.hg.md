Ladakh mein border ke paas ki trip ke liye agent pehle ek plan likhta hai. Jeep tabhi book ho sakti hai jab permit aa jaaye, camp tabhi jab jeep ho. Pichhle hafte permit refuse hua, aur agent ne phir bhi jeep, guide aur camp book kar diye, kyunki wo bas apni list par neeche chalta gaya.

**`run_plan(parts, desk, hands)` likho.** Har part `{"name": ..., "needs": [...], "after": [...]}` hai:

- `needs`: yahan likha har part pehle **done** hona chahiye.
- `after`: yahan likha har part pehle **over** hona chahiye, yaani done, failed ya blocked. Price sheet sabke baad aati hai, chahe kuch bhi hua ho.

Jis part ki koi need failed ya blocked hai, wo khud turant **blocked** hai aur kabhi nahi chalta.

Rounds mein kaam karo. Har round mein wo parts lo jo abhi shuru ho sakte hain, plan ke kram mein, zyada se zyada `hands`, aur `desk.run(names)` ek baar call karo. Wo dict `{name: True or False}` lautata hai, done ya failed. Jab kuch shuru na ho sake, ruk jao. Tab jo bacha wo **stuck** hai: parts jo ek doosre ka wait karte hain, ya aise part ka jo plan mein hai hi nahi.

Ek dict return karo jisme har part ki entry ho: `{"is": "done"}`, `{"is": "failed"}`, `{"is": "stuck"}` ya `{"is": "blocked", "because": [...]}`. `because` mein un saare **failed** parts ke naam hain jo ise chahiye, seedhe ya doosre parts ke `needs` se hokar, sorted.
