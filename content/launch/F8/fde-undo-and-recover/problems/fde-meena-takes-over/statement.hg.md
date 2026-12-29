16:40 par agent ne ek student ka order chhod diya aur Meena ko likha: "Please take over." Aur kuch nahi. Meena ne trace ki saath lines padhi aur customer ko phone kiya, jise sab kuch phir se batana pada. Usne do cheezein try ki jo agent pehle hi kar chuka tha. 17:00 par bed, jo sirf hold par tha, kisi aur ko chala gaya.

**`handover(goal, question, trace, now, room)` likho.** Ye Meena ke phone ke liye note return karta hai, lines ki ek list.

`trace` mein agent ki calls kram se hain. Jo call chali wo `{"tool": "hold_item", "ok": True, "say": "Bed B-12 held", "until": "17:00"}` hai, jahan `until` `None` hai agar cheez khatam nahi hoti. Mana hui call `{"tool": "book_van", "ok": False, "why": "no van before 18:00"}` hai. Saare time aaj ke `HH:MM` hain, `now` bhi.

Lines is kram mein likho:

1. `WANTS <goal>` aur `ASK <question>`: customer kya chahta hai, aur Meena ko kya tay karna hai.
2. `UNTIL <until> <say>` har us cheez ke liye jo `now` ke **baad** khatam hoti hai, sabse jaldi wali pehle. Barabar time wale trace ke kram mein rehte hain.
3. `OVER <until> <say>` har us cheez ke liye jo khatam ho chuki, `now` par ya pehle, trace ke kram mein.
4. `NO <tool>: <why>` jo mana hua uske liye. Wahi tool aur wahi `why` ek hi line hai, aur ek se zyada baar ho to peeche ginti: `NO book_van: no van before 18:00 (x3)`. Inkaar ko mat gino agar wahi tool trace mein **baad mein** chal gaya. Kram pehle gine hue inkaar ka hai.
5. `DONE <say>` har us call ke liye jo chali aur khatam nahi hoti, trace ke kram mein.

Note mein `room` characters ki jagah hai, aur har line apni length plus 1 leti hai. 1 aur 2 ki lines hamesha hoti hain, chahe wo zyada lambi hon. Phir 3, 4 aur 5 ki lines par kram se chalo: line ab bhi fit hoti hai to jodo, warna chhodo aur agli dekho. Agar lines chhooti hain, to note ko `+ <k> more in the log` par khatam karo. Ye aakhri line kuch nahi leti.
