`n` fine slips ek line mein hain (negative matlab refund). Line ko `k` lagataar hisson mein order se kaato: `base = n / k` aur `extra = n % k` ho to pehle `extra` hisson mein `base + 1` slips, baaki mein `base`. Koi hissa khaali bhi ho sakta hai.

**Function likho** `vector<long long> splitTotals(Clerk& clerk, int n, int k)`. `clerk.addUp(lo, hi)` position `lo` se `hi - 1` tak ki slips ka sum deta hai (positions 0 se).

- Har hisse ke liye ise theek ek baar call karo, khaali hisse ke liye bhi.
- Har call apne naye thread par (calling thread par nahi), aur saari `k` calls ek saath chalein.
- `k` sums hisson ke order mein return karo. `std::async` aur `std::future` use karo.

Program sums, total, kitne alag helper threads ne call ki, aur ek saath sabse zyada kitni calls chali, print karta hai.
