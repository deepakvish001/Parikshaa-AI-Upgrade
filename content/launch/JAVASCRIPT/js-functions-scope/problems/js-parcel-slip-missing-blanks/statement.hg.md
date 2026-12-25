Ek post office counter par parcels book karta hai. Clerk slip ke kuch box khaali chhod sakta hai, aur program unhe bharta hai.

**Function `makeParcel(weight, rate, fee, token)` likho.** Wo object `{ weight, rate, fee, token }` return karta hai. Jo argument `undefined` hai, wo aise bharta hai:

- `rate`: **is call ke waqt** ka board rate, jo `officeRate()` deta hai.
- `fee`: `weight * rate`, isi slip ke rate se.
- `token`: `nextToken()` se ek naya number.

Jo value di gayi hai wo waisi hi rehti hai, `0` bhi. `nextToken()` **sirf tab** call karo jab token khaali ho, kyunki har call ek token kharch karti hai.

`officeRate`, `nextToken` aur baaki program likha hua hai. Board rate din mein badalta rehta hai.
