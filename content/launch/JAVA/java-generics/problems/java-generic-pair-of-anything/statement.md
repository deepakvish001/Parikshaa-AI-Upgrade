A festival has `n` stall records. Each record joins a stall's name (`String`) with its coupon count (`Integer`). Other parts of the program join other types, so one class must hold **any two types**.

**Write the class `Pair<A, B>`**. Its two values never change after it is made.

- constructor `Pair(A first, B second)`, methods `A first()` and `B second()`;
- `Pair<B, A> flip()`: a new pair with the two values exchanged;
- `<C> Pair<A, C> withSecond(C other)`: a new pair with the same first value and `other` as second;
- `equals(Object o)`: `true` when `o` is a pair whose first **and** second are equal in value (also write `hashCode`);
- `toString()`: `(first, second)`, with one space after the comma.

`main` is written for you.
