**`settle(claims, student)` likho: sources alag baat kahein to tay karo ki kaunsi late fee lagti hai, ya wo ek baat batao jo helper ko poochhni hai.**

University ka search aise passages laata hai jo Rs 200, Rs 500 aur Rs 0 kehte hain: kuch doosre students ke liye, kuch aise office ke jiski kam chalti hai.

- `claims` dicts ki list hai, har passage ke liye ek:
  - `source`: uska number, sab alag;
  - `office`: `"senate"`, `"exam office"` ya `"college"`. Diya hua `RANK` sabse mazboot (0) se sabse kamzor (2) tak jaata hai;
  - `only`: wo kiske liye hai, jaise `{"level": "phd", "campus": "north"}`; `{}` matlab sabke liye;
  - `fee`: rupaye.
- `student` ek dict hai jisme `campus`, `course` aur `level` keys hain. Anjaan value `None` hai.

**Agar saari baatein pata hain:**

1. Claim **fit** hota hai agar uske `only` ki har cheez student ki baaton ke barabar ho.
2. Fit hone wale claims mein se unme ke **sabse mazboot office** wale rakho.
3. Unme se **sabse sateek** rakho: jinke `only` mein sabse zyada entries hain.
4. Jo bachta hai wahi **tay karta** hai. Wo kai fees bol sakta hai.

**Agar kuch baatein pata nahi**, to har us student ko socho jo wo ho sakta hai. Anjaan baat ki value wo koi bhi ho sakti hai jo kisi claim mein us baat ke liye hai, ya aisi jo kisi claim mein nahi.

- Agar in sab students ko wahi fees milti hain, to **`{"fees": fees, "sources": sources}` return karo**: alag alag fees, shayad ek bhi nahi, aur un sab claims ke numbers jo inme se kam se kam ek student ke liye tay karte hain. Dono mein chhota pehle.
- Warna **`{"ask": fact}` return karo**: alphabet ke kram mein pehli anjaan baat jo farak daalti hai. Baat farak daalti hai agar inme se do students sirf isi baat mein alag hain aur unhe alag fees milti hain.
