Lakshmipur ka transport office har bus route ko stops ki ek chain ki tarah rakhta hai. Stops ke number `1` se `n` tak hain. Stop `i` ek number likhta hai, `nxt[i]`: stop `i` ke baad bus kis stop par jaati hai. Agar `nxt[i]` `0` hai, to route stop `i` par khatam hota hai aur bus depot laut jaati hai.

Ek bus stop `s` se shuru hoti hai aur arrows ke peeche chalti hai. Do cheezein ho sakti hain:

- wo aise stop par pahunchti hai jiska `nxt = 0` hai, aur route khatam; ya
- wo **ring road** par pahunchti hai: stops ka ek loop jo wapas khud me hi le jaata hai, to bus hamesha gol-gol ghoomti rehti hai.

Office har ring ko kaatna chahta hai. Loop wale route ke liye use do stops chahiye:

- **entry**: loop ka wo pehla stop jahan bus pahunchti hai;
- **closer**: loop ka wo stop jiska arrow wapas entry ki taraf hai. Iska `nxt` `0` kar do to route ek seedhi line ban jaayega.

**Har route ke liye entry aur closer print karo, beech me ek space. Agar route depot par khatam hota hai, to `-1` print karo.**

Stops ek array me rakhe nodes hain: `nxt[i]` node `i` ka `next` hai, aur `0` `nullptr` / `null` ka kaam karta hai. Tum array par chal sakte ho, ya pointers (C++) ya references (Java) se asli nodes bana sakte ho.

Do functions likho:

- `loopEntry(nxt, s)` (Python aur C me: `loop_entry`) entry lautata hai, ya loop na ho to `-1`;
- `loopCloser(nxt, entry)` (Python aur C me: `loop_closer`) closer lautata hai.

Kuch baatein yaad rakho:

- Loop khud `s` se shuru ho sakta hai, aur ek stop khud ki taraf point kar sakta hai (ek stop ka loop: tab entry aur closer ek hi stop hain).
- Kai stops ek hi stop ki taraf point kar sakte hain. Jin stops tak bus kabhi nahi pahunchti, wo kahin bhi point kar sakte hain, entry ki taraf bhi.
- Sirf kuch variables se kaam chalane ki koshish karo, marks ke liye size `n` ka array nahi. Ye chapter dikhata hai ki do pointers ye kaise karte hain.
