**Ek class `Train` likho jo ek train ki number wali seats route ke hisson me bechti hai: seat hold karo, payment lo, aur bina payment wala hold apne aap khatam hone do.**

Program `Train(seats, stops, keep, age)` banata hai. Seats 1 se `seats` tak hain, stops 0 se `stops - 1` tak. `a` se `b` ki journey (`a < b`) raaste ka har hissa leti hai, yaani `a` se `b` tak har do lagataar stops ke beech ka. Isliye ek seat 0 se 3 tak aur phir 3 se 5 tak bik sakti hai. `now` poore seconds me hai aur kabhi peeche nahi jaata.

- `hold(now, name, a, b)`: is vyakti ke liye ek seat rakho aur uska number lautao, ya `None` agar koi seat `a` se `b` tak poore raaste free nahi. **Agar is naam ke paas pehle se live hold ya paid ticket hai, to usi seat ka number lautao aur kuch mat badlo**, `a` aur `b` chahe jo hon.
- `pay(now, name)`: agar naam ke paas live hold hai, to wo paid ticket ban jaata hai. `True` lautao agar naam ke paas ab paid ticket hai, tab bhi jab payment pehle ho chuka tha. Warna `False` lautao.
- `cancel(now, name)`: agar naam ke paas live hold ya paid ticket hai, to uske hisse turant phir free hain: `True` lautao. Warna `False` lautao.
- `count(now, a, b)`: page par dikhne wala number: kitni seats `a` se `b` tak poore raaste free hain. **Ye number purana ho sakta hai, par ek pakke niyam ke hisaab se:** jodi `a, b` ke liye samay `t` par nikaala number isi jodi ke liye tab tak lautaya jaata hai jab tak `now < t + age`, seats ke saath chahe jo ho. Uske baad agla `count` use phir se nikaalta hai.

**`t` par bana hold tab tak live hai jab tak `now < t + keep`.** Phir uske hisse free hain. Paid ticket apne aap kabhi khatam nahi hota. Khatam ya cancel hone ke baad naam phir hold kar sakta hai.

**Kaunsi seat dein.** Jo bhi seat `a` se `b` tak free hai, uska free stretch dekho: lagataar free hisson ka sabse lamba silsila jiske andar ye journey aati hai. **Sabse chhote** free stretch wali seat do, taaki lambe stretch poore bache rahein. Barabar ho to chhota number do.

**Java, C++ aur JavaScript me.**

- Java aur C++: `hold` ek `int` lautata hai, aur `None` ki jagah `0` hai, yaani koi seat khaali nahi.
- JavaScript: `hold` seat ka number lautata hai, ya `None` ki jagah `null`.
