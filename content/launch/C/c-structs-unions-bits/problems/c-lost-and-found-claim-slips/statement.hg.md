Railway station ka lost property desk har claim ke liye ek slip likhta hai. Slip maalik ko teen mein se **ek** tareeke se sabit karti hai:

- `P x`: ticket number `x` (10 digits tak ho sakta hai)
- `T x`: cloak room ka token number `x`
- `B c x`: berth, coach letter `c` aur seat `x`

**Type `Claim` ko tag aur union ke roop mein likho, aur paanch functions.** `Claim makeTicket(long long x)`, `Claim makeToken(int x)` aur `Claim makeBerth(char c, int x)` slip banate hain. `void printClaim(const Claim *p)` bina new line ke `ticket x`, `token x` ya `berth c-x` print karta hai. `int sameClaim(const Claim *a, const Claim *b)` `1` tabhi return karta hai jab dono slips **ek hi kind** ki hon aur unki value same ho (berth ke liye same coach aur same seat).

Baaki program likha hua hai. Har nayi slip ke liye wo pehle ki same slips ginta hai.
