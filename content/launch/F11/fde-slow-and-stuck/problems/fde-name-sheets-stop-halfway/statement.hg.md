Shaadi ke cards ke har set ke saath printer lifaafon ke liye naam ke stickers ki sheets bhi banata hai. Raat ko ek program din bhar ke mehmaanon ke naam sheets mein badalta hai.

**Customer ne kya dekha.** "Diwali tak ye har raat chalta tha. Ab shuru hota hai, machine dheemi ho jaati hai, aur bees minute baad screen par ek shabd hota hai: `Killed`. Ek bhi sheet nahi chhapti. Chhote din mein ab bhi chalta hai." Raat ki file mein ab bees lakh naam hain, aur machine chhoti hai.

**`print_names(reader, press, page)` ko** aise kaam **karna chahiye**:

- `reader.read()` file ka agla hissa laata hai: rows ki list, ya **file khatam ho to khaali list**. Saare hisse barabar nahi hote, aur chhota hissa matlab file khatam, aisa nahi hai.
- Row `order` aur `name` wala dict hai. Ek order ki saari rows saath khadi hain, par ek order kai hisson tak chal sakta hai. Jo `name` khaali hai ya ek akela space hai wo **blank row** hai: wo nahi chhapti.
- `press.sheet(order, names)` ek sheet chhaapta hai: **ek** order ke 1 se `page` tak naam. Naam apne kram mein chhaapo. Order ki har sheet bhari hoti hai, sirf aakhri mein kam naam ho sakte hain.
- Ek dict return karo: `sheets`, kitni sheets chhapi, aur `blank`, kitni blank rows thi.
- **Limit:** jo row padh li gayi par abhi chhapi nahi wo machine ki memory mein hai (blank rows nahi ginti). Kisi bhi waqt aisi rows `room` se zyada nahi honi chahiye. `room` matlab `page` plus file ka sabse lamba hissa.

Chhoti file sahi nikalti hai. **`print_names` ko theek karo taaki wo limit mein rahe.** Uske aas paas ka program file aur press banta hai aur memory ki rows ginta hai. Zyada hone par wo `stopped` aur wajah print karta hai.
