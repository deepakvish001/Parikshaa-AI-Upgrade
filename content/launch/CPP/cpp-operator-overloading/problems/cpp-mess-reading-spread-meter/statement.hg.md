Hostel mess mein `m` fridge hain. Har ek ka meter temperature ki readings ek ek karke leta hai aur batata hai ki haal ki readings mein kitna fark hai.

**Function object `SpreadMeter` likho** jismein ye members hon:
- `SpreadMeter(int k)`: aisa meter jo aakhri `k` readings dekhta hai.
- `long long operator()(int x)`: reading `x` leta hai aur aakhri `k` readings mein sabse badi minus sabse chhoti return karta hai (jab tak `k` se kam hain, sabhi ki).
- `int operator()() const`: is meter ne kitni readings li hain.

Meters kuch bhi share nahi karte. Meter ki copy usi readings se aage chalti hai, apne dam par.
