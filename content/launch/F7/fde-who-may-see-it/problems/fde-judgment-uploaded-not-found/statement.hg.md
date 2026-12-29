**`check_index(files, parts, now, grace)` likho: file shelf ko search index se milao aur batao kya galat hai.**

Law firm ki indexing job ruk gayi, aur chaar din kisi ko pata nahi chala. Nayi files milti hi nahi thi.

Saare time poore minutes mein hain.

- `files` shelf hai, yaani sach: `{"id", "rev", "changed", "readers"}`. `changed` wo time hai jab file ka text ya readers aakhri baar badle. `readers` wo naam hain jo use padh sakte hain.
- `parts` index hai: `{"file", "rev", "part", "of", "readers"}`. File 1 se `of` tak number wale parts mein kaati jaati hai. File ke ek `rev` ke saare parts ka `of` ek hi hota hai. Koi part do baar ho sakta hai; usse nuksaan nahi.

Har file ko **zyada se zyada ek** word do, jo pehla sahi baithe.

**Urgent**, hamesha bataya jaata hai:

1. `"gone"`: index mein aisi file ke parts hain jo shelf par nahi hai.
2. `"open"`: uske kam se kam ek part mein, `rev` jo bhi ho, aisa reader hai jo file ke `readers` mein **nahi** hai.

**Late**, tabhi bataya jaata hai jab `now - changed` `grace` ya usse zyada ho:

3. `"missing"`: index mein uska ek bhi part nahi.
4. `"old"`: kam se kam ek part ka `rev` file se alag hai, ya usme file ka koi ek `readers` wala naam nahi hai.
5. `"torn"`: 1 se `of` tak ke kisi number ka part nahi hai.

**`{"urgent": [...], "late": [...], "since": ...}` return karo.** Dono lists mein `[id, word]` ke jode hain, `id` se sorted. `since` `late` wali files mein sabse chhota `changed` hai, ya `None`.
