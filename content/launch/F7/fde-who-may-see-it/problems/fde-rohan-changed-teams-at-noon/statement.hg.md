**`context(chat, now, members, files, found)` likho: tay karo ki person ke agle sawaal ke liye model ko kaunse purane turns aur kaunsi files mil sakti hain.**

Ek law firm mein Rohan dopahar ko us team mein gaya jo uske purane client ke khilaaf hai. Uski subah wali chat mein helper ne phir bhi us client ka secret offer bata diya: login mein purani team thi, aur purane jawab model ko dobara gaye.

- `members` staff office ki list hai. Row `{"person", "group", "from", "to"}` kehti hai ki person group mein `from` ke pal se hai, aur `to` ke pal par **ab nahi hai**. `to` `null` (`None`) hai jab ant pata nahi; wo aane wale time mein bhi ho sakta hai. Ek person ki ek hi group ke liye kai rows ho sakti hain.
- `files` file ki ID se uske `readers` tak le jaata hai, logon aur groups ke naam (groups `@` se shuru hote hain). Jo file `files` mein nahi, wo wapas le li gayi.
- `found`: wo IDs jo search naye sawaal ke liye laati hai, sabse achhi pehle.
- `chat` mein `person`, `login_groups` (login ke waqt ke groups) aur `turns` hain, sabse purana pehle. Turn mein `n` uska number hai, aur `sources` wo files jinse uska jawab likha gaya (shayad ek bhi nahi).

Saare time `2026-03-02T12:05` jaise text hain, isliye pehle wala time chhota text hai.

Person file tab khol sakta hai jab `readers` mein uska naam ho, ya koi aisa group jisme wo **`now` ke pal par** hai. Wapas li gayi file koi nahi khol sakta.

**`{"history": [...], "files": [...]}` return karo:**

- `"files"`: `found`, un files ke bina jo person abhi nahi khol sakta, usi kram mein.
- `"history"`: pehle turn se aage ke turn numbers. Wo us **pehle turn se theek pehle khatam** hoti hai jiska koi source person abhi nahi khol sakta. Us turn ke baad ka sab bhi bahar rehta hai, sources jo bhi hon: baad ka jawab pehle wale ko dohra sakta hai.
