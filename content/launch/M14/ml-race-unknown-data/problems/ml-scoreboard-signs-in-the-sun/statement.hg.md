Cricket scoreboard ki light readings wale har naye `14 × 14` photo mein **painted sign batao**.

**`name_signs(old, names, new)` likho.** `old` `(n, 14, 14)` floats, `names` `n` sign numbers, `new` `(q, 14, 14)`. `q` whole numbers return karo. Inputs ko mat badalna. Method tum banao.

Photos ke baare mein:

- Ground ke `k` signs hain, `0` se `k - 1`; har ek ke kuch purane photos sahi number ke saath.
- Sign halke paint ka hai, 6 by 6 readings mein aata hai, hamesha same size aur seedha. Poora photo mein hai, par **pole hilta hai, isliye kahin bhi ho sakta hai**.
- Board kitna kaala aur paint kitna chamakta hai, har photo mein badalta hai.
- Shaam ko board **ek taraf se doosri taraf dheere-dheere halka** hota hai, kisi bhi disha mein, paint se bhi zyada tez ho sakta hai.
- Har reading mein thoda grain hai.

File ke saare naye photos par:

$$\text{score} = \frac{\#\{\text{new photos with the right sign}\}}{\#\{\text{new photos}\}}$$

$\text{score} \ge 0.85$ par pass.
