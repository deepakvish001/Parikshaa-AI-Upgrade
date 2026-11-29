Physics lab me Tanvi ka group bacteria ka ek culture ugaata hai jo har ghante `b` guna ho jaata hai. `e` ghante baad wo `b^e` guna ho jaate hain. Numbers bahut bade ho jaate hain, isliye lab notebook sirf **`b^e` modulo `998244353`** rakhti hai (`998244353` se divide karne par bacha remainder, jo ek prime hai).

`e` `10^18` jitna bada ho sakta hai, to `b` ko khud se `e` baar guna karna bahut dheema hai, aur ek-ek kadam neeche jaane wali recursion `10^18` calls gehri hogi. **Fast power** use karo:

- `fastPow(b, 0) = 1` (base case).
- Warna `half = fastPow(b, e / 2)` **ek baar** nikaalo, aur `half · half` lautao, `e` odd ho to ek aur `b` se guna.
- Har product ke baad `% 998244353` lo, 64-bit numbers ke saath (C++ me `long long`, Java me `long`, JavaScript me `BigInt`).

Tanvi ye bhi jaanna chahti hai ki **recursion kitni gehri gayi**: sabse gehre pal par stack par kitne frames the. `fastPow` khud ko sirf ek baar bulata hai, isliye ye calls ki ginti hai, aur aakhri call, `e = 0` wali, bhi ginti me aati hai. `e = 0` ke liye gehraai 1 hai.

Tumhe `t` sawaal milte hain. Har `b` aur `e` ke liye **`b^e % 998244353` aur gehraai print karo**, beech me ek space. `0^0` ko 1 maana jaata hai.

Gehraai zyada se zyada 61 hai, kyunki `10^18` me 60 binary digits hain.
