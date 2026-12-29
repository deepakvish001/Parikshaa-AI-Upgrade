`final` fields wali class `LockerTag` likho. Bana tag **kabhi nahi badalta**; code theek karne par **naya** tag banta hai.

- `LockerTag(String owner, int[] codes)`.
- `String owner()`, `int size()` (codes ki ginti), `int code(int i)` (position `i`, `0` se).
- `LockerTag withCode(int i, int value)`: wahi owner aur codes wala naya tag, bas position `i` par `value`.

Program apni arrays dobara use karta hai: tag banane ke baad usi array par likh sakta hai. Wo `q` commands chalata hai; tags banne ke order mein `1, 2, 3, …`:
- `make NAME k c1 … ck` `k` codes wala tag banata hai;
- `fix T i v` tag `T` se `withCode(i, v)` banata hai;
- `show T` tag `T` ka owner aur codes print karta hai.

`make` aur `fix` naye tag ka number print karte hain.
