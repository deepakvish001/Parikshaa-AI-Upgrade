Ek raat ke liye **`sync_tables(tables, marks, copy)` likho**: jo bhi table copy ho sakti hai use copy karo, chahe koi ek fail ho, aur batao ki har table ka kya hua.

Cold storage chain har raat apni tables mandi portal par copy karti hai. Kal raat ek rate `12,50` likha gaya, `rates` table fail hui, aur program wahin ruk gaya. Uske baad ki koi table taazi nahi thi.

- `tables`: tables, usi kram mein jisme kaam hona chahiye. Har ek mein `name` aur `needs` hai, yaani wo tables jo pehle sahi honi chahiye. Table hamesha unke baad aati hai jinki use zaroorat hai.
- `marks`: table ke naam se uski pichhli achhi copy ke mark ki dict. Isi ko badlo; ye agli raat ke liye rakhi jaati hai.
- `copy(name, since)` ek table ke changes copy karta hai. Use table ka mark do, ya `0` jab koi mark na ho. Ye naya mark lautata hai, ya `None` jab kuch badla hi nahi tha: tab purana mark rehta hai.
- `copy` `TableError(text)` raise karta hai jab sirf ye table copy nahi ho sakti. Baaki ka kaam chal sakta hai.
- `copy` `SourceDown` raise karta hai jab poora storage hi nahi mil raha. Aaj raat `copy` dobara call mat karo.

Har table inme se ek state mein khatam hoti hai, ek note ke saath:

| State | Kab | Note |
|---|---|---|
| `"ok"` | copy ho gayi | `""` |
| `"failed"` | uske liye `copy` ne raise kiya | `TableError` ka text, ya `"source down"` |
| `"waiting"` | jis table ki use zaroorat hai wo aaj raat `"ok"` par khatam nahi hui, isliye ye copy nahi hoti | uske `needs` mein aisa pehla naam |
| `"not tried"` | uski baari se pehle source band ho gaya | `""` |

Source band hone ke baad bachi hui har table `"not tried"` hai, chahe use kisi ki bhi zaroorat ho. Jo table `"ok"` nahi hai uska mark nahi badalta.

**`{"tables": [[name, state, note], …], "night": word}` return karo**, tables diye hue kram mein. Word `"down"` hai agar source band hua; warna `"good"` agar sab ok hain, `"failed"` agar koi nahi, `"partial"` agar kuch hain.
