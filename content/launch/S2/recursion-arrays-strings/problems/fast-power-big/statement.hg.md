Tumhe `t` sawaal milte hain, har ek me `b` aur `e`. Recursion se **`b^e` modulo `998244353`** (`998244353`, jo prime hai, se bhaag ka remainder) nikaalo, aur ye bhi batao ki recursion kitni gehri gayi.

`e` `10^18` jitna bada ho sakta hai, to `b` ko khud se `e` baar guna karna bahut dheema hai, aur ek-ek kadam neeche jaane wali recursion `10^18` calls gehri hogi. **Fast power** use karo:

- `fastPow(b, 0) = 1` (base case).
- Warna `half = fastPow(b, e / 2)` **ek baar** nikaalo, aur `half · half` lautao, `e` odd ho to ek aur `b` se guna.
- Har product ke baad `% 998244353` lo, 64-bit numbers ke saath (C++ me `long long`, Java me `long`, JavaScript me `BigInt`).

Tanvi ye bhi jaanna chahti hai ki **recursion kitni gehri gayi**: sabse gehre pal par stack par kitne frames the. `fastPow` khud ko sirf ek baar bulata hai, isliye ye calls ki ginti hai, aur aakhri call, `e = 0` wali, bhi ginti me aati hai. `e = 0` ke liye gehraai 1 hai.

Tumhe `t` sawaal milte hain. Har `b` aur `e` ke liye **`b^e % 998244353` aur gehraai print karo**, beech me ek space. `0^0` ko 1 maana jaata hai.

Gehraai zyada se zyada 61 hai, kyunki `10^18` me 60 binary digits hain.
