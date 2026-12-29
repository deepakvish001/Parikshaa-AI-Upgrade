Trip plan ke parts sahi kram mein chalao, aur jis part ki need fail ho gayi use block karo.

Border ke paas ki trip ka permit refuse hua, aur agent ne phir bhi jeep, guide aur camp book kar diye.

**`run_plan(parts, desk, hands)` likho.** Har part `{"name": ..., "needs": [...], "after": [...]}` hai:

- `needs`: yahan likha har part pehle **done** hona chahiye.
- `after`: yahan likha har part pehle **over** hona chahiye, yaani done, failed ya blocked.

Jis part ki koi need failed ya blocked hai, wo khud turant **blocked** hai aur kabhi nahi chalta.

Rounds mein kaam karo:

1. Wo parts lo jo abhi shuru ho sakte hain, plan ke kram mein, zyada se zyada `hands`.
2. `desk.run(names)` ek baar call karo. Wo dict `{name: True or False}` lautata hai, done ya failed.
3. Jab kuch shuru na ho sake, ruk jao. Jo bacha wo **stuck** hai: parts jo ek doosre ka wait karte hain, ya aise part ka jo plan mein hai hi nahi.

**Ek dict return karo jisme har part ki entry ho:** `{"is": "done"}`, `{"is": "failed"}`, `{"is": "stuck"}` ya `{"is": "blocked", "because": [...]}`. `because` mein un saare **failed** parts ke naam hain jo ise chahiye, seedhe ya doosre parts ke `needs` se hokar, sorted.
