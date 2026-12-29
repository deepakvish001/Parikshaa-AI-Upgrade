Class `Pair<A, B>` likho jo **kinhi do types** ko rakhe; banne ke baad uski values nahi badaltin.

- constructor `Pair(A first, B second)`, methods `A first()` aur `B second()`;
- `Pair<B, A> flip()`: do values ulti wala naya pair;
- `<C> Pair<A, C> withSecond(C other)`: wahi first aur `other` second wala naya pair;
- `equals(Object o)`: `true` jab `o` aisa pair ho jiska first **aur** second value mein barabar ho (`hashCode` bhi likho);
- `toString()`: `(first, second)`, comma ke baad ek space.

`main` likha hua hai; wo `n` stall names (`String`) ko coupon counts (`Integer`) se jodta hai.
