Agra ke Sharma Mithai Bhandar me do packing counters hain, `A` aur `B`. Har counter ek samay me ek order pack karta hai, us kram me jisme customers uski line me jude. Aane wala customer dono counters dekhta hai aur us par judta hai jahan **kam log** hain, us insaan ko bhi gin kar jiska order pack ho raha hai. Agar dono par barabar log hain, to customer `A` par judta hai.

`n` customers hain, aane ke kram me diye hue. Customer `i` minute `a` par aata hai aur order ko `s` minute packing chahiye. Customer ki packing tab shuru hoti hai jab customer aata hai ya jab us counter par usse pehle wala insaan khatam karta hai, jo bhi baad me ho. Time ki barabari do niyam tay karte hain:

- jis insaan ki packing minute `a` par khatam hoti hai, wo minute `a` par customer ke aane tak ja chuka hai;
- ek hi minute par aane wale customers ek-ek karke, input ke kram me, chunte hain.

**Har customer ke liye print karo ki wo kis counter par juda aur uski packing kis minute khatam hui.**

Har counter ke liye ek queue rakho jisme wahan ke logon ke khatam hone ke time hon. Do functions likho:

- `pickCounter(a)` minute `a` tak khatam ho chuke sabko hataata hai aur counter `A` ke liye `0` ya counter `B` ke liye `1` lautata hai;
- `joinCounter(c, a, s)` customer ko counter `c` par jodta hai aur khatam hone ka time lautata hai.

Python aur C me naam `pick_counter` aur `join_counter` hain. Khatam hone ke time `2^31` se bahut bade ho sakte hain, isliye 64-bit integers lo.
