"Exam form ki late fee kitni hai?" Search Sarvodaya University ke paanch passages laata hai, aur wo Rs 200, Rs 500 aur Rs 0 kehte hain. Kuch doosre students ke liye hain. Kuch aise office ke hain jiski yahan nahi chalti. Aur kabhi do offices sach mein alag baat kehte hain, tab helper ko chup chaap ek nahi chunna chahiye.

Pehle wale step ne har passage ko padh kar ek **claim** banaya hai, jo dict hai:

- `source`: uska number, sab alag;
- `office`: `"senate"`, `"exam office"` ya `"college"`. Program `RANK` deta hai, sabse mazboot (0) se sabse kamzor (2) tak;
- `only`: wo kiske liye hai, jaise `{"level": "phd", "campus": "north"}`; `{}` matlab sabke liye;
- `fee`: rupaye.

`student` ek dict hai jisme `campus`, `course` aur `level` keys hain. Value `None` hai jab student ne wo baat nahi batayi.

**Jis student ki saari baatein pata hain**, uski fee aise tay hoti hai:

1. Claim **fit** hota hai agar uske `only` ki har cheez student ki baaton ke barabar ho.
2. Fit hone wale claims mein se sirf unme ke **sabse mazboot office** ke bachte hain.
3. Unme se sirf **sabse sateek** bachte hain: jinke `only` mein sabse zyada entries hain.
4. Jo bachta hai wahi **tay karta** hai. Agar wo ek se zyada fee bolta hai, to sources aapas mein sehmat nahi hain.

**Jab kuch baatein pata na hon**, to har us student ko socho jo wo ho sakta hai: anjaan baat ki value wo koi bhi ho sakti hai jo kisi claim mein us baat ke liye hai, ya aisi jo kisi claim mein nahi hai.

**`settle(claims, student)` likho.**

- Agar in sab students ko wahi fees milti hain, to `{"fees": fees, "sources": sources}` return karo. `fees` alag alag fees hain, chhoti pehle: ek ho to wahi jawab hai, kai hon to sab dikhani hain, aur ek bhi na ho to koi passage kaam ka nahi. `sources` un sab claims ke numbers hain jo inme se kam se kam ek student ke liye tay karte hain, chhota pehle.
- Warna helper ko ek baat poochhni hai: `{"ask": fact}` return karo. Ye alphabet ke kram mein pehli anjaan baat hai jo farak daalti hai: inme se do students sirf isi baat mein alag hain aur unhe alag fees milti hain.
