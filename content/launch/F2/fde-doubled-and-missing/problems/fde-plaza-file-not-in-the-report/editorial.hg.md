## Samasya

**Feed aur din ke wo jode batao jinki achhi file honi chahiye thi par hai nahi.**

## Samasya samjho

Report fail nahi hui thi, bas kam aayi thi. Jo data aaya hi nahi wo na error deta hai, na row. Use dekhne ka ek hi tareeka hai: us list se milao jo honi chahiye thi, aur wo list database me nahi hai: use hum banate hain.

> **Note:** 0 rows wali file aayi thi. Shaant din aur khoyi file Rukhsana ki list me ek jaise nahi dikhne chahiye.

## Hal tak pahuncho

P1 ke liye 1 se 3 March check karo; uska `stop_dt` NULL hai aur wo 1 March ko band tha. 3 March ke liye usne pehle `BAD`, phir `OK` file bheji. **Kyun ye example?** 2 March ki file kisi ne bhi nahi bheji, isliye files me us din ka naam tak nahi hai.

P1 ki expected list 2 aur 3 March hai. 3 March ki 2 files hain aur 1 `OK` hai: theek. 2 March ki 0 files hain: `NO FILE`. Agar din `file_in` se lete, to 2 March hamare liye hota hi nahi.

## Code likho

Recursive CTE din ginta hai. `COALESCE(f.stop_dt, days.d)` khule sire ko hamesha kaafi door bana deta hai. `LEFT JOIN` ke baad `COUNT(i.file_id)` batata hai ki kuch nahi aaya ya kharab aaya, aur `HAVING` sirf bina `OK` wale groups rakhta hai.

[[code-tabs]]

## Jaancho aur seekho

1 din ki range, leap day, aur kai din baad par sahi `biz_dt` ke saath aayi file check karo. **Time complexity:** `f` feeds aur `d` din ke liye `O(f · d)` jode, saath me files se ek join. Ise monthly report se pehle chalao, baad me nahi.
