Omar, ek trainee, ne firm ki search mein do steel companies ke naam likhe. Use ek purani akhbaar ki cutting dikhi, aur uske upar: `14 files found`. Saath mein `next page` ka link tha, jo khaali page par le gaya. Shaam tak trainees ke kamre ko pata tha ki merger ki taiyaari chal rahi hai. Koi band file kabhi khuli hi nahi. Numbers hi kaafi the.

**`page(engine, person, size, after, cap)` likho.** Ye ek hi tay sawaal ke results ka ek page banata hai. **Jo bhi return ho, wo un files par nirbhar nahi hona chahiye jo person nahi khol sakta.** `{"hits": [...], "count": ..., "next": ...}` return karo.

`engine` poori firm mein search karta hai:

- `engine.batch(start)` jagah `start` se 10 tak hits deta hai, jagah 0 se ginti hai. Hit hai `{"id", "score", "readers"}`. Kram tay hai: zyada score pehle, score barabar ho to chhoti `id` (text ki tarah). 10 se kam hits, ya ek bhi nahi, matlab ant.
- `engine.total()` poori firm ke hits ki ginti deta hai.

Person `{"name", "groups"}` hai aur file tab khol sakta hai jab `readers` mein uska naam ho ya uska koi ek group.

- `hits`: agli `size` files jo person khol sakta hai, `[id, score]` ke jode, engine ke kram mein. `after` `None` ho to sabse upar se shuru karo. Warna `after` wahi hai jo tumne pichhle page par `next` mein return kiya, aur page us pehli khulne laayak file se shuru hota hai jo kram mein **us jagah ke baad** aati hai.
- `next`: `None` jab aage aisi koi file nahi jo wo khol sakta hai. Warna **is page ke aakhri hit** ka joda `[id, score]`. Person ye value link mein padh sakta hai, isliye isse use saari files ke beech ki jagah pata nahi chalni chahiye.
- `count`: poore result mein se kitni files wo khol sakta hai, sirf is page se aage ki nahi. `cap` ya zyada hon to `cap` return karo (page tab `cap or more` likhta hai).

Jab koi page palat raha hota hai, files aur rights badalte rehte hain: `after` jis file ka naam leta hai wo tab se band ya delete ho chuki ho sakti hai. Agla page phir bhi usi jagah se aage badhna chahiye.
