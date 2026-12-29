Har raat cold storage chain apni tables mandi portal par copy karti hai: owners, crops, rates, lots aur bhi. Kal raat ek rate `12,50` likha gaya, `rates` table fail hui, aur program wahin ruk gaya. Subah uske baad ki koi table taazi nahi thi, aur vyapariyon ko bik chuke lots dikh rahe the.

Ek raat ke liye **`sync_tables(tables, marks, copy)` likho.**

- `tables` un tables ki list hai, usi kram mein jisme kaam hona chahiye. Har ek mein `name` aur `needs` hai, yaani wo tables jo pehle sahi honi chahiye (lot apne owner ki taraf ishaara karta hai). Table hamesha unke baad aati hai jinki use zaroorat hai.
- `marks` table ke naam se uski pichhli achhi copy ke mark ki dict hai. Isi ko badlo; ye agli raat ke liye rakhi jaati hai.
- `copy(name, since)` ek table ke changes copy karta hai. Use table ka mark do, ya `0` jab abhi koi mark na ho. Ye naya mark lautata hai, ya `None` jab kuch badla hi nahi tha: tab purana mark waisa hi rehta hai.
- `copy` `TableError(text)` raise karta hai jab sirf ye ek table copy nahi ho sakti. Baaki ka kaam chal sakta hai.
- `copy` `SourceDown` raise karta hai jab poora storage hi nahi mil raha. Tab aaj raat `copy` dobara call mat karo.

Har table aaj raat inme se ek state mein khatam hoti hai, ek note ke saath:

| State | Kab | Note |
|---|---|---|
| `"ok"` | copy ho gayi | `""` |
| `"failed"` | uske liye `copy` ne raise kiya | `TableError` ka text, ya `"source down"` |
| `"waiting"` | jis table ki use zaroorat hai wo aaj raat `"ok"` par khatam nahi hui, isliye ye copy nahi hoti | uske `needs` mein aisa pehla naam |
| `"not tried"` | uski baari se pehle source band ho gaya | `""` |

Source band hone ke baad bachi hui har table `"not tried"` hai, chahe use kisi ki bhi zaroorat ho. Jo table `"ok"` nahi hai uska mark nahi badalta.

`{"tables": [[name, state, note], …], "night": word}` return karo, tables diye hue kram mein. Word `"down"` hai agar source band hua; warna `"good"` agar sab ok hain, `"failed"` agar koi nahi, aur `"partial"` agar kuch hain.
