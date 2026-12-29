"Maine judgment nau baje upload kiya, aur baarah baje bhi helper kehta hai ki koi nahi hai." Indexing job chaar din pehle ruk gayi thi, aur kisi ko pata nahi tha. Firm ke IT desk ki Kavita ab har das minute mein ek check chahti hain jo shelf ko index se milaye aur bataye ki kya galat hai.

**`check_index(files, parts, now, grace)` likho.** Saare time poore minutes mein hain.

- `files` shelf hai, yaani sach: `{"id", "rev", "changed", "readers"}`. `changed` wo time hai jab file (uska text ya uske readers) aakhri baar badli. `readers` wo naam hain jo use padh sakte hain.
- `parts` wo hai jo index mein hai: `{"file", "rev", "part", "of", "readers"}`. File 1 se `of` tak number wale parts mein kaati jaati hai. File ke ek `rev` ke saare parts ka `of` ek hi hota hai. Job kabhi ek part do baar likh deti hai; usse koi nuksaan nahi.

Har file ko **zyada se zyada ek** word do, jo pehla sahi baithe.

**Urgent**, turant bataya jaata hai, badlaav kitna bhi taaza ho, kyunki koi zaroorat se zyada dekh sakta hai:

1. `"gone"`: index mein aisi file ke parts hain jo shelf par nahi hai.
2. `"open"`: uske kam se kam ek part mein, `rev` jo bhi ho, aisa reader hai jo file ke `readers` mein **nahi** hai.

**Late**, tabhi bataya jaata hai jab `now - changed` `grace` ya usse zyada ho, kyunki job ko thoda time chahiye:

3. `"missing"`: index mein uska ek bhi part nahi.
4. `"old"`: kam se kam ek part ka `rev` file se alag hai, ya usme file ka koi ek `readers` wala naam nahi hai.
5. `"torn"`: 1 se `of` tak ke kisi number ka part nahi hai.

`{"urgent": [...], "late": [...], "since": ...}` return karo. Dono lists mein `[id, word]` ke jode hain, `id` se sorted. `since` `late` wali files mein sabse chhota `changed` hai, ya `None`: job lagbhag tab se peeche chal rahi hai.
