Function object `SpreadMeter` likho, jo ek-ek temperature reading leta hai aur batata hai ki haal ki readings kitni door hain.

- `SpreadMeter(int k)`: aakhri `k` readings dekhta hai.
- `long long operator()(int x)`: reading `x` lo aur aakhri `k` readings ka sabse bada minus sabse chhota lautaao (`k` se kam hon to sabka).
- `int operator()() const`: is meter ne kitni readings li.

`m` meters hain aur wo kuch share nahi karte. Meter ki copy unhi readings se aage apne aap chalti hai.
