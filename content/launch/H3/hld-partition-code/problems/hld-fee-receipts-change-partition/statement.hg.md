**Ek class `Partitions` likho jo hostel ki fee receipts ko database partitions me baante, aur partitions ki ginti badalne par bataye ki kaunsi receipts apni jagah badalti hain.**

Receipt ke partition ka number `code(key) % count` hai, jahan `count` partitions ki abhi ki ginti hai. Partitions ke number 0 se shuru hote hain.

Program me function `code(key)` pehle se hai; use hi call karo, Python ka `hash()` kabhi nahi. Wo `h = 0` se shuru karta hai, aur key ke har character `c` ke liye, left se right, `h = (h + ord(c)) ** 3 % 9941` karta hai. Aakhri `h` hi code hai.

Program ek `Partitions(count)` banata hai, jisme koi receipt nahi hoti, aur teen methods call karta hai.

- `put(key)` receipt ko rakhta hai aur uske partition ka number lautata hai. Jo key pehle se rakhi hai wo waisi hi rehti hai: wo dobara nahi rakhi jaati aur kram me apni jagah par rehti hai. Uske partition ka number phir se lautao.
- `resize(count)` partitions ki ginti ko `count` kar deta hai, jo badi, chhoti ya wahi ho sakti hai. Har rakhi hui receipt nayi ginti ke hisaab se apne partition me jaati hai. Tuples `(key, old, new)` ki list lautao, sirf un receipts ke liye jinka partition number badla hai, usi kram me jisme receipts pehli baar put hui thi.
- `loads()` `count` numbers ki list lautata hai: partition 0 me kitni receipts hain, partition 1 me kitni, aur aage bhi aise hi. Khaali partition ke liye 0.

**Java, C++ aur JavaScript me.**

- Java aur C++: `resize` `Move` ki list lautata hai, jiske `key`, `from` aur `to` wahi hain jo tuple `(key, old, new)` me hain. `loads` `int[]` (Java) ya `vector<int>` (C++) lautata hai.
- JavaScript: `resize` ek array lautata hai, jiska har item array `[key, old, new]` hai, aur `loads` numbers ka array.
- `ord(c)` character ka code hai: Java aur C++ me khud `char` number ki tarah, JavaScript me `c.charCodeAt(0)`.
