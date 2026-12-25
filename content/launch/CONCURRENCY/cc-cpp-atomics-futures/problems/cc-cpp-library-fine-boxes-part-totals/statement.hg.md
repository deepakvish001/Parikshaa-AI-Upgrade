Ek library mein `n` fine slips ek lambi line mein rakhi hain. Negative slip matlab refund. Head librarian `k` helpers se unhe jodne ko kehta hai, **ek hisse ke liye ek helper, sab ek saath kaam karte hue**.

Line ko `k` lagatar hisson mein, order mein, kaata jaata hai. Maano `base = n / k` aur `extra = n % k`. Pehle `extra` hisson mein `base + 1` slips hain, baaki mein `base`. Koi hissa khaali bhi ho sakta hai.

**Function likho** `vector<long long> splitTotals(Clerk& clerk, int n, int k)`. `clerk.addUp(lo, hi)` position `lo` se `hi - 1` tak ki slips ka sum deta hai (positions 0 se shuru). Har hisse ke liye ise theek ek baar call karo, khaali hisse ke liye bhi, har call apne naye thread par (calling thread par kabhi nahi), aur saari `k` calls ek saath chalti hon. `k` sums hisson ke order mein return karo. `std::async` aur `std::future` use karo.

Program sums, unka total, kitne alag helper threads ne call ki, aur ek waqt mein sabse zyada kitni calls chal rahi thi, ye print karta hai.
