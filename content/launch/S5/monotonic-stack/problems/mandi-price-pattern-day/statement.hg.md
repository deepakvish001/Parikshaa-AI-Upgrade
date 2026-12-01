Sunita tai Lasalgaon mandi me pyaaz khareedti hain aur har din ka bhaav likhti hain: `a[1], a[2], ..., a[n]` rupaye prati quintal.

Wo din `k` ko **settle day** kehti hain agar usse pehle bhaav ek baar ek neeche se **upar** gaya aur phir din `k` tak **neeche** aaya, par **us neeche tak nahi**. Numbers me: aise din `i < j < k` hain jinke liye

**`a[i] < a[k] < a[j]`**

Din `i` purana neecha hai, din `j` chotti hai, aur din `k` unke beech settle hota hai. Dono nishaan strict hain: neeche ya chotti ke **barabar** bhaav nahi ginta.

Jaise, bhaav `3 6 2 5 4` ke saath din 4 settle day hai: `3` (din 1) `< 5` (din 4) `< 6` (din 2). Din 3 nahi hai: uska bhaav `2` har pichhle bhaav se neeche hai.

**Har bhaav ki list ke liye pehla settle day print karo (din 1 se ginte hain), ya `-1` agar koi nahi.**

Ek function `firstSettleDay(a)` likho (Python aur C me: `first_settle_day`). **Mumkin choityon ka stack** use karo: har din ke liye har pichhle din ko chotti maan kar aazmana `10^5` dinon ke liye bahut slow hai.
