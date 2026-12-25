Ek festival mein `n` stall records hain. Har record stall ke naam (`String`) ko uske coupon count (`Integer`) se jodta hai. Program ke doosre hisse doosre types jodte hain, isliye ek class ko **koi bhi do types** rakhne hain.

**Class `Pair<A, B>` likho**. Banne ke baad uski dono values kabhi nahi badalti.

- constructor `Pair(A first, B second)`, methods `A first()` aur `B second()`;
- `Pair<B, A> flip()`: dono values adla badli karke naya pair;
- `<C> Pair<A, C> withSecond(C other)`: wahi first value aur second mein `other` wala naya pair;
- `equals(Object o)`: `true` jab `o` ek pair ho jiska first **aur** second dono value mein barabar hon (`hashCode` bhi likho);
- `toString()`: `(first, second)`, comma ke baad ek space.

`main` likha hua hai.
