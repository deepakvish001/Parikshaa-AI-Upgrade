Mess ek bill sheet banata hai. Har row ek student hai, do numbers ke saath: li gayi `plates` aur ek plate ka `rate`. Kuch box khaali chhoot gaye, jinhe pandas `NaN` dikhata hai.

Warden ke rules:

- Khaali `plates` ka matlab student ne **0** plates li.
- Khaali `rate` ka matlab us sheet ka **usual rate**, yaani number `usual`.
- Likha hua `0` khaali nahi hai. Rate `0` ka matlab free khana.

**`fill_bill(df, usual)` likho. `df` ek DataFrame hai jisme `plates` aur `rate` columns hain. Har row ka bill (`plates × rate`), usi order mein, poore numbers ki list mein lautao.**
