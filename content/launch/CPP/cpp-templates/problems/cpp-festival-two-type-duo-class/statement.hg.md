Diwali mele ke har stall par ek card hai jisme do entries hain. Do entries kisi bhi do type ki ho sakti hain: naam aur diyon ki ginti, do numbers, ya do words.

**Class template `Duo<A, B>` likho**, jisme:
- constructor `Duo(A first, B second)`
- `first()` aur `second()`, jo dono entries return karte hain
- `setFirst(x)` aur `setSecond(x)`, jo ek entry badalte hain
- `flipped()`, jo ek **naya** `Duo<B, A>` return karta hai jisme entries ulti hain; purana card nahi badalta

Card ki copy apne aap mein alag card hai: copy badalne se original nahi badalna chahiye.

Class ke aas paas ka program likha hua hai. Wo teen cards rakhta hai: card `1` `Duo<string, int>` hai, card `2` `Duo<int, int>` aur card `3` `Duo<string, string>`.
