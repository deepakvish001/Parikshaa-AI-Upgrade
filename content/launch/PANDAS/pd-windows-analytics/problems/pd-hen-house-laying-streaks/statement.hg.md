Har murgi ki sabse lambi aur current anda dene ki streak nikaalo.

`df` me columns `hen`, `day`, `eggs` hain: din `day` par murgi `hen` ne `eggs` ande diye. Rows **kisi order me nahi** hain, kuch dino ki kisi murgi ki row hi nahi hai, aur ek murgi ki ek din me zyada se zyada ek row hai.

**Streak** un dino ka set hai jinke numbers lagataar hain (jaise 4, 5, 6), aur murgi ki har din ki row hai jisme `eggs` 0 se zyada hai. 0 ande wali row streak tod deti hai, aur bina row wala din bhi.

**`laying_streaks(df)` likho.** Har murgi ki ek row wala **DataFrame return karo**, **murgiyan alphabetical order me**, in columns ke saath:

- `hen`
- `longest`: murgi ki sabse lambi streak ki length, kabhi anda nahi diya to `0`.
- `current`: wo streak jo murgi ke **sabse naye** recorded din par khatam hoti hai, us din anda nahi to `0`.
