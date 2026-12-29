Brackets ki string `s` boxes batati hai: `(` box kholta hai aur `)` band karta hai. Ek ke baad ek likhe boxes saath saath rakhe hain; `(` aur `)` ke beech likha box us box ke **andar** hai. **Boxes ki kul value print karo, modulo `1000000007`.**

- **khaali** box `()` ki value 1 rupaya;
- **saath saath** rakhe boxes ki value unka **jod**;
- jis box ke **andar** cheezein hain uski value andar wali value ka **double**.

Yaani `()` 1 hai, `(())` 2, `()()` 2, aur `(()(()))` `2 · (1 + 2) = 6` hai.

`boxValue(s)` function likho (Python aur C me: `box_value`). Line me 400000 characters ho sakte hain aur boxes 200000 gehre, isliye value me hazaaron digits ho sakte hain: saath saath remainder lete raho. Jo function har level ke liye khud ko call kare use 200000 calls ek ke upar ek chahiye hongi.
