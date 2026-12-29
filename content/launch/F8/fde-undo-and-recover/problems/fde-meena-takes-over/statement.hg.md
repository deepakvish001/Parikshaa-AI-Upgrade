Wo chhota note likho jo agent us insaan ke liye chhodta hai jo uska kaam sambhaalega.

Agent ne ek student ka order chhod diya aur sirf "Please take over." likha. Meena ko sab kuch phir se poochna pada. Is beech bed, jo sirf hold par tha, haath se nikal gaya.

**`handover(goal, question, trace, now, room)` likho.** `trace` mein agent ki calls kram se hain. Saare time aaj ke `HH:MM` hain, `now` bhi.

- Jo call chali: `{"tool": "hold_item", "ok": True, "say": "Bed B-12 held", "until": "17:00"}`. `until` `None` hai agar cheez khatam nahi hoti.
- Mana hui call: `{"tool": "book_van", "ok": False, "why": "no van before 18:00"}`.

**Lines ki list return karo, is kram mein:**

1. `WANTS <goal>` aur `ASK <question>`.
2. `UNTIL <until> <say>` har us cheez ke liye jo `now` ke **baad** khatam hoti hai, sabse jaldi wali pehle. Barabar time wale trace ke kram mein rehte hain.
3. `OVER <until> <say>` har us cheez ke liye jo khatam ho chuki, `now` par ya pehle, trace ke kram mein.
4. `NO <tool>: <why>` jo mana hua uske liye. Wahi tool aur wahi `why` ek hi line hai, aur ek se zyada baar ho to peeche ginti: `NO book_van: no van before 18:00 (x3)`. Inkaar ko mat gino agar wahi tool trace mein **baad mein** chal gaya. Kram pehle gine hue inkaar ka hai.
5. `DONE <say>` har us call ke liye jo chali aur khatam nahi hoti, trace ke kram mein.

Note mein `room` characters ki jagah hai, aur har line apni length plus 1 leti hai. 1 aur 2 ki lines hamesha hoti hain, chahe zyada lambi hon. Phir 3, 4 aur 5 ki lines kram se lo: line ab bhi fit ho to jodo, warna chhodo aur agli dekho. Agar `k` lines chhooti hain, to ant mein `+ <k> more in the log` likho, jo kuch nahi leti.
