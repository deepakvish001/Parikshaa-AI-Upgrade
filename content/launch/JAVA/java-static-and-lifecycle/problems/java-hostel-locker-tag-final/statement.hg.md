Hostel mein har locker par ek tag lagta hai jis par owner ka naam aur item codes ki list hoti hai. Chhapa hua tag **kabhi nahi badalta**. Jab koi code theek karna ho, to **naya** tag chhapta hai aur purana waisa hi rehta hai.

**Class `LockerTag` likho** jiske fields `final` hon, aur:

- `LockerTag(String owner, int[] codes)`;
- `String owner()`, `int size()` (codes ki ginti) aur `int code(int i)` (position `i` ka code, ginti `0` se);
- `LockerTag withCode(int i, int value)`: naya tag deta hai jisme wahi owner aur codes hain, bas position `i` par `value` hai.

Class ke aas paas ka program likha hua hai. Wo apne arrays dobara use karta hai: tag banane ke baad wo usi array ko agle tag ke liye overwrite kar sakta hai. Wo `q` commands chalata hai, aur tags banne ke order mein `1, 2, 3, …` number paate hain:

- `make NAME k c1 … ck` `k` codes wala tag banata hai;
- `fix T i v` tag `T` se naya tag `withCode(i, v)` banata hai;
- `show T` tag `T` ka owner aur saare codes print karta hai.

`make` aur `fix` naye tag ka number print karte hain.
