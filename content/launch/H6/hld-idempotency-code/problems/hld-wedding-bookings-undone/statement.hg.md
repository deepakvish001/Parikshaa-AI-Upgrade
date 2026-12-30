**Ek class `Runner` likho jo shaadi ke saare steps book kare (hall, cook, band aur aage), ya jo book ho chuka hai use cancel kare, aur jo kisi bhi crash ke baad apne log se kaam poora kare.**

Program har baar server shuru hone par `Runner(log, call)` banata hai, aur phir `resume()` call karta hai. Nayi shaadi ke liye wo `start(wedding, steps)` call karta hai; `steps` naamon ki list hai. Dono ko kuch lautana nahi hai.

`call(wedding, step, op)` kisi aur company se poochta hai. `op` `"do"` ya `"undo"` hai. Wo lautata hai:

- `"busy"`: kuch nahi hua. Phir se poocho, turant bhi, jitni baar zaroorat ho; `busy` hamesha nahi rehta.
- `"no"`: sirf `do` ke liye. Company ne mana kiya, kuch nahi hua, aur is step ke har agle `do` ko bhi `"no"` milta hai.
- `"ok"`: kaam ho gaya, ya pehle se hua pada tha. Booked step ke `do` ko aur jo step booked nahi uske `undo` ko bhi `"ok"` milta hai aur kuch nahi badalta. Par `undo` ke baad `do` step ko phir se book karta hai.

**Shaadi me kya hona chahiye:** steps ko list ke kram me `do` karo, har ek ko pichhle ke `ok` hone ke baad. Koi step `no` kahe, to booked steps ko `undo` karo, aakhri booked pehle, aur khatam karo. Iske alawa na kuch book ho, na kuch cancel ho. Crash booking cancel karne ki wajah nahi hai: `resume()` shaadi ko wahin se aage badhata hai.

**Log har crash ke baad bachta hai; objects nahi.** `log.append(record)` ek record poora save karta hai; record texts aur texts ki lists ki ek list hai. `log.records()` sabko lautata hai, sabse purana pehle. Sirf log hi `resume()` ko bata sakta hai ki kaunsi shaadiyan poori nahi hui aur unke steps kya hain.

**Crash:** har `append` aur har `call` ek action hai. Crash kisi action ke theek baad aata hai: action ho chuka hai, par uska jawab kho gaya aur aage kuch nahi chalta. Use catch mat karo. `resume()` me bhi crash aa sakta hai.

**Java, C++ aur JavaScript me.**

- Java aur C++: log ka har record strings ki ek flat list hai, `List<String>` (`vector<string>`), jiske andar koi aur list nahi hoti. List kitni bhi lambi ho sakti hai.
- Java: constructor `Runner(Log log, Companies companies)` hai, aur company ko `companies.call(wedding, step, op)` se call karte ho.
- C++: `Log& log` ko reference ki tarah rakho, jaise constructor ko milta hai. Copy ek alag object hoga.
