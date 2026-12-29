Assi logon ki ek law firm mein ek helper hai jo case files se jawab deta hai. Meera, ek intern, bail orders ke baare mein poochhti hai. Bail wali baarah files wo khol sakti hai, par helper use ek file dikhata hai, ya ek bhi nahi. Senior partner yahi poochhta hai to poori list milti hai.

Purani search pehle poori firm ki sabse achhi `k` files leti thi, aur uske baad wo hataati thi jo Meera nahi khol sakti. Tum ise dobara likhoge.

**`search(files, person, words, k)` likho.** Sabse achhi `k` files ki IDs return karo, **sirf un files mein se jo ye person khol sakta hai**, sabse achhi pehle.

- File ek dict hai: `id`, `text` (chhote letters, words ke beech ek space) aur `readers`, logon aur groups ke naamon ki list.
- `person` hai `{"name": ..., "groups": [...]}`. Group ke naam `@` se shuru hote hain, logon ke nahi. Person file tab khol sakta hai jab `readers` mein uska naam ho ya uska kam se kam ek group ho.
- Kuch files purane system se aadhi-adhoori aayi hain: `readers` hai hi nahi, ya `null` hai (Python mein `None`). Aisi file **koi nahi** khol sakta jab tak clerk use theek na kare. Khaali list ka matlab bhi koi nahi.
- File ka score hai `words` ke kitne **alag** words uske text mein poore word ki tarah hain. Word `bail` text `the bailiff came` mein nahi hai. Word kitni baar aaya, isse fark nahi padta.
- Score 0 wali file result nahi hai. Zyada score behtar hai; score barabar ho to chhoti `id` (text ki tarah compare karke) pehle.

Agar person aisi `k` se kam files khol sakta hai, to jitni hain utni return karo.
