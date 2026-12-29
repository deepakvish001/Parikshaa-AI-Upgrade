**Ek pass ke baad swaps ki ginti aur spot `1` se `n` ke daam batao.**

- `n` bechne wale spot `1` se `n` par hain. Spot `i` ke **neeche** wale spot `2i` aur `2i + 1` hain, agar wo `n` se bade na hon.
- Jis spot ke neeche koi spot hai un sab par ek baar jao, sabse bade aise spot se spot `1` tak.
- Spot par neeche wale bechne walon me kam daam wala lo (barabari me spot `2i` wala).
- Agar uska daam is spot ke daam se **strictly kam** hai, to dono jagah badalte hain.
- Jo neeche gaya uske peeche nahi jaana.

`oneRound(price)` likho (Python aur C me: `one_round`) jo list badle aur swaps ki ginti lautaye.
