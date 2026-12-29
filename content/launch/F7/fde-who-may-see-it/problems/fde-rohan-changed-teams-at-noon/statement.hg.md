Rohan ek textile mill ki team mein tha. Somvaar dopahar baarah baje wo us team mein chala gaya jo mill ke **khilaaf** kaam karti hai. Baarah bajkar paanch minute par usne apni subah wali chat mein aage likha, aur helper ne jawab mein mill ka settlement offer bata diya. Iski do wajah thi: uske login mein purani team hi thi, aur subah ke jawab chat mein hi the, jo har sawaal ke saath model ko dobara jaati hai.

**`context(chat, now, members, files, found)` likho.** Ye tay karta hai ki Rohan ke agle sawaal ke liye model ko kya milega. `{"history": [...], "files": [...]}` return karo.

- `members` staff office ki list hai. Row `{"person", "group", "from", "to"}` kehti hai ki ye person is group mein `from` ke pal se hai, aur `to` ke pal par **ab nahi hai**. `to` `null` (`None`) hai jab koi ant pata nahi. Ek person ki ek hi group ke liye kai rows ho sakti hain: log jaate hain aur laut aate hain. Ant aane wale time mein bhi ho sakta hai.
- `files` file ki ID se uske `readers` tak le jaata hai, logon aur groups ke naam (group ke naam `@` se shuru hote hain). Person file tab khol sakta hai jab uska naam wahan ho, ya koi aisa group jisme wo **`now` ke pal par** hai. Jo file `files` mein nahi, wo wapas le li gayi: use koi nahi khol sakta.
- `found` wo IDs hain jo search naye sawaal ke liye laati hai, sabse achhi pehle. `"files"` yahi list hai, un files ke bina jo person abhi nahi khol sakta, usi kram mein.
- `chat` mein `person`, `login_groups` (login ke waqt ke groups) aur `turns` hain, sabse purana pehle. Turn mein `n` uska number hai, aur `sources` wo files jinse uska jawab likha gaya (shayad ek bhi nahi).

Har jawab pichhle saare turns ko dekh kar likha gaya tha, isliye wo unki baat dohra sakta hai. Isliye `"history"` mein pehle turn se aage ke turn numbers hain, aur wo us **pehle turn se theek pehle khatam** hoti hai jiska koi source person abhi nahi khol sakta. Wo turn aur uske baad ka sab bahar rehta hai, unke apne sources jo bhi hon.

Saare time `2026-03-02T12:05` jaise text hain, isliye pehle wala time chhota text bhi hai.
