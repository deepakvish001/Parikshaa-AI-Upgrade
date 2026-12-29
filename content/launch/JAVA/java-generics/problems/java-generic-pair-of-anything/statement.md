Write the class `Pair<A, B>`, holding **any two types**; its values never change after it is made.

- constructor `Pair(A first, B second)`, methods `A first()` and `B second()`;
- `Pair<B, A> flip()`: a new pair with the two values exchanged;
- `<C> Pair<A, C> withSecond(C other)`: a new pair with the same first value and `other` as second;
- `equals(Object o)`: `true` when `o` is a pair whose first **and** second are equal in value (also write `hashCode`);
- `toString()`: `(first, second)`, one space after the comma.

`main` is written; it joins `n` stall names (`String`) with coupon counts (`Integer`).
