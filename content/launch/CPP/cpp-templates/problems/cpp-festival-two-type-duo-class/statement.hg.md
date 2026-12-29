Class template `Duo<A, B>` likho: kinhi do types ki do entries wala card.

- constructor `Duo(A first, B second)`;
- `first()` aur `second()` do entries lautaate hain;
- `setFirst(x)` aur `setSecond(x)` ek entry badalte hain;
- `flipped()` ulti entries wala **naya** `Duo<B, A>` lautata hai; purana card nahi badalta.

Card ki copy apna alag card hai: copy badalne se original na badle.

Program teen cards rakhta hai: card `1` `Duo<string, int>`, card `2` `Duo<int, int>` aur card `3` `Duo<string, string>`.
