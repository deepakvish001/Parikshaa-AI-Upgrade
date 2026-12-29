**`search(files, person, words, k)` likho: jo files ye person khol sakta hai, unme se sabse achhi `k` dhoondho.**

Law firm ki purani search pehle poori firm ki sabse achhi `k` files leti thi, phir band files hataati thi. Jo intern baarah sahi files khol sakti thi, use ek dikhi, ya ek bhi nahi.

- File ek dict hai: `id`, `text` (chhote letters, words ke beech ek space) aur `readers`, logon aur groups ke naamon ki list.
- `person` hai `{"name": ..., "groups": [...]}`. Group ke naam `@` se shuru hote hain, logon ke nahi.

Niyam:

1. Person file tab khol sakta hai jab `readers` mein uska naam ho ya uska kam se kam ek group ho.
2. `readers` hai hi nahi, `null` hai (Python mein `None`), ya khaali list hai, to file **koi nahi** khol sakta.
3. File ka score hai `words` ke kitne **alag** words uske text mein poore word ki tarah hain, chahe kitni baar. `bail` text `the bailiff came` mein nahi hai.
4. Score 0 wali file result nahi hai.
5. Zyada score behtar hai. Score barabar ho to chhoti `id` (text ki tarah compare karke) pehle.

**IDs ki list return karo, sabse achhi pehle.** Aisi files `k` se kam hon to jitni hain utni return karo.
