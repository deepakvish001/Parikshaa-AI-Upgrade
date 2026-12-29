`print_names` ko theek karo: wo file se mehmaanon ke naam sticker sheets par chhaapta hai, par use memory mein kam rows rakhni hain.

**Customer ne kya dekha.** "Diwali tak ye har raat chalta tha. Ab machine dheemi ho jaati hai, aur bees minute baad screen `Killed` kehti hai. Ek bhi sheet nahi chhapti. Chhote din mein ab bhi chalta hai." Raat ki file mein ab bees lakh naam hain, aur machine chhoti hai.

**`print_names(reader, press, page)` ko** aise kaam **karna chahiye**:

- `reader.read()` file ka agla hissa laata hai: rows ki list, ya **file khatam ho to khaali list**. Hisse barabar nahi hote, aur chhote hisse ka matlab file khatam nahi hai.
- Row `order` aur `name` wala dict hai. Ek order ki saari rows saath hain, par kai hisson tak chal sakti hain. Jo `name` khaali hai ya ek akela space hai wo **blank row** hai: wo nahi chhapti.
- `press.sheet(order, names)` ek sheet chhaapta hai: **ek** order ke 1 se `page` tak naam, apne kram mein. Order ki har sheet bhari hoti hai, sirf aakhri mein kam naam ho sakte hain.
- **Limit:** jo row padh li gayi par abhi chhapi nahi wo memory mein hai (blank rows nahi ginti). Kisi bhi waqt aisi rows `room` se zyada nahi honi chahiye. `room` matlab `page` plus file ka sabse lamba hissa.

**Ek dict return karo**: `sheets`, kitni sheets chhapi, aur `blank`, kitni blank rows thi.

Aas paas ka program file aur press banta hai aur memory ki rows ginta hai. Zyada hone par wo `stopped` aur wajah print karta hai.
