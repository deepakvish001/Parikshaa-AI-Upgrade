`n` trucks ka ek convoy Pune se guzarta hai. Truck `1` sabse aage hai, phir truck `2`, aur aise truck `n` tak. Har truck ka ek **time** hai: wo second jab uske depot pahunchne ki ummeed hai.

Shuru me truck `1` ka time `d_1` hai, aur har truck `i > 1` ka time truck `i - 1` ke time plus `d_i` hai. Har `d_i` `0` se `9` tak ka ek digit hai.

`q` events hain, ek ke baad ek:

- `1 l r`: trucks `l` se `r` ek flyover paar karte hain jahan overtaking mana hai. Koi truck is group ke apne se aage wale kisi truck se pehle nahi pahunch sakta. To `l` se `r` tak har truck `i` ka time **trucks `l, l + 1, ..., i` ke abhi ke times me sabse bada** ban jaata hai. Truck `l` ka time wahi rehta hai, aur `l..r` ke bahar ke trucks matter nahi karte.
- `2 l r v`: police check trucks `l` se `r` ko late karta hai. Unme har ek ka time `v` badhta hai.
- `3 l r`: ek sawaal.

Check ke baad kisi truck ka time apne peeche wale trucks se bhi zyada ho sakta hai. Trucks ke numbers kabhi nahi badalte.

**Har sawaal ke liye trucks `l` se `r` ke abhi ke times ka jod batao.**

Function `exitTimes(gaps, events)` likho (Python aur C me: `exit_times`) jo jawab sawaalon ke order me lautaye.
