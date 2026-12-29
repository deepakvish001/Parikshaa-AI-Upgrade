Hospital chain ke bill ka naya form aaya hai. Kanoon ke hisaab se wo mahine ki pehli tareekh se lagna chahiye: na ek shaam pehle, na ek subah baad. Chain ke hospitals Salem, Muscat aur Kathmandu mein hain, aur koi aadhi raat ko wahan baithna nahi chahta. Isliye naya program hafton pehle install hota hai, aur ek **flag** naya bill apne aap on karta hai. Pichhli baar flag ne server ki ghadi dekhi, jo UTC par chalti hai, aur Salem subah saadhe paanch tak purane bill print karta raha.

**`flag_state(flag, hospital, now)` likho.** `hospital` mein `name` aur `offset` hai, yaani uski ghadi UTC se kitne minute aage hai (Salem 330). `now` UTC mein time hai, jaise `"2026-03-31 18:30"`. `flag` mein ye hai:

- `force`: hospital ke naam se `true` ya `false` ka dict, emergency mein haath se set kiya hua;
- `only`: un hospitals ki list jinke liye flag hai, ya sabke liye `null`;
- `from`: on hone ka pehla din, ya `null` jab tay nahi hua;
- `own_from`: hospital ke naam se koi aur pehla din (ya `null`), jo wahan `from` ki jagah lagta hai;
- `until`: on rehne ka **aakhri din**, ya koi ant na ho to `null`.

Is order mein tay karo:

1. Jo hospital `force` mein hai uski value wahi hai, baaki kuch bhi kahe. Apne aap kuch nahi badalta.
2. Jo hospital `only` mein nahi hai wo hamesha off hai.
3. Warna flag apne pehle din ke 00:00 se `until` wale din ke ant tak on hai, **dono hospital ki apni ghadi se**. Pehla din na ho to hamesha off, aur tab bhi jab `until` pehle din se pehle ho.

`{"on": …, "next": …}` return karo: `now` par flag on hai ya nahi, aur `now` ke **baad** ka agla moment jab wo apne aap badlega, UTC mein aur `now` ki tarah likha hua, ya `null` agar kabhi nahi badlega.
