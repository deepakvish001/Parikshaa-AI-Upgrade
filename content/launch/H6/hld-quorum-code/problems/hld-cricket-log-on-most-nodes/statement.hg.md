**2 methods likho, `Follower.append` aur `Leader.reply`, jo `n` servers ke cricket logs ko leader ke log ke barabar bana dein.**

Yahan aaye saare attributes starter ke constructors bana dete hain. Log entries `(term, ball)` ki list hai; jagah 1 se ginti hain, yaani jagah 1 matlab `log[0]`. Har leader ka apna ek number hai, uska term, jo kisi aur leader ka nahi. Logs ant me alag ho sakte hain. Par agar 2 logs me kisi jagah term same hai, to shuru se wahan tak wo barabar hain.

Program follower `f` ko jagah `next[f]` se aage ki entries bhejta hai, aur saath me leader ka term `t`, uska `commit`, in entries se theek pehle wali jagah `prev`, aur us jagah ka term `prev_term`.

**`append(t, prev, prev_term, entries, commit)`** follower par chalta hai aur `(term, ok, match)` lautata hai:

1. Agar `t` uske apne `term` se chhota hai, to `(term, False, 0)` lautao. Warna `term` ko `t` karo.
2. Agar `prev` 0 se upar hai aur uske `log` me `prev` par entry nahi, ya uska term `prev_term` se alag hai, to `(term, False, 0)` lautao.
3. `entries` ko `prev` ke baad ki jagahon se milao. Jis pehli jagah par term alag ho, us entry ko aur uske baad ka saara log hata do. Jo entries nahi hain unhe jodo. Iske alawa kuch mat hatao.
4. `match` hai `prev + len(entries)`. Message ke `commit` aur `match` me se jo chhota hai, uske apne `commit` ko wahan tak badhao; kabhi mat ghatao. `ok` `True` hai.

**`reply(f, t, ok, match)`** leader par chalta hai, jab `f` ka wo jawab aata hai:

1. Agar `t` uske `term` se bada hai, to `over` ko `True` karo, aur kuch mat badlo aur ruk jao.
2. `ok` nahi hai, to `next[f]` ko 1 ghatao, par `match[f] + 1` se neeche kabhi nahi, aur ruk jao.
3. `match[f]` ko `match` tak badhao; kabhi mat ghatao. `next[f]` ko `match[f] + 1` karo.
4. `commit` ko us sabse badi jagah tak badhao jo `n` servers me se aadhe se zyada ke paas hai **aur** jiski entry ka term leader ka apna hai. Leader ke paas uski saari entries hain, follower ke paas `match[f]` tak ki.

Messages aur jawab der se, dobara, ya kabhi nahi aa sakte.

**Java, C++ aur JavaScript me.**

- `prev_term` ka naam `prevTerm` hai. `next` aur `match` arrays hain, dono me `n` jagah hain, aur index follower ka number hai; jagah 0 kaam nahi aati.
- Java: entry ek `Entry` hai jisme `term()` aur `ball()` hain. `append` se `new Answer(term, ok, match)` lautao. Parameters `commit` aur `match` usi naam ke attributes ko chhupa dete hain, isliye attributes ke liye `this.commit` aur `this.match` likho.
- C++: entry ek `Entry` hai jisme `term` aur `ball` hain. `append` se `Answer{term, ok, match}` lautao. Parameters `commit` aur `match` usi naam ke attributes ko chhupa dete hain, isliye attributes ke liye `this->commit` aur `this->match` likho.
- JavaScript: entry ek array `[term, ball]` hai, aur `append` ek array `[term, ok, match]` lautata hai.
