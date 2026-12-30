**Ek class `Log` likho jo courier hub ke parcel scans rakhe, taaki kai groups wahi scans apni-apni speed se padh sakein.**

Program ek `Log(parts)` banata hai. Scans `parts` partitions me rehte hain, jinke number 0 se shuru hote hain. Har partition me pehle scan ka offset 0 hai, agle ka 1, aur aise hi aage. Scans kabhi hataye nahi jaate.

- `append(key, text)` scan ko partition `place(key, parts)` ke ant me rakhta hai aur `(partition, offset)` lautata hai. Function `place` diya hua hai: `key` ke characters ke codes ka jod, modulo `parts`.
- `join(group, start)` naya group jodta hai. Har partition ke liye group ki ek **read position** aur ek **saved position** hoti hai; dono agle scan ka offset hain. `start` agar `"old"` hai to dono 0 se shuru hoti hain. `"new"` par dono har partition ke abhi ke ant se shuru hoti hain, yaani group ko sirf baad me jode gaye scans milte hain.
- `read(group, part, limit)` partition `part` me group ki read position se texts ki list lautata hai, offset ke kram me, zyada se zyada `limit`. Read position unke aage badh jaati hai. Kuch na bacha ho to `[]` lautata hai.
- `commit(group)` group ki read positions ko uski saved positions me copy karta hai, saari partitions me.
- `restart(group)` group ka crash hai: saari partitions me uski read positions wapas saved positions par chali jaati hain.
- `lag(group)` batata hai ki saari partitions milakar kitne scans group ki saved positions par ya unke baad hain.

Group ek hi baar join karta hai, aur uska naam kisi bhi doosri call me usse pehle nahi aata. Koi group doosre group ko dikhne wali cheez nahi badal sakta.

**Java, C++ aur JavaScript me.**

- Java aur C++: `append` ek `Spot` lautata hai jisme `partition` aur `offset` hain.
- JavaScript: `append` object `{ partition, offset }` lautata hai.
- Java me jo `place` diya hua hai, wo class `Log` ka static method hai.
