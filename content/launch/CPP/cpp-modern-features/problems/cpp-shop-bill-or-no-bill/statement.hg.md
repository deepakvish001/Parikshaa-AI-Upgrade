`optional<int> billTotal(const map<string, int>& prices, const vector<string>& basket)` likho: `n` items ki price list par item names ki basket ka bill.

- Basket ka **har** naam price list par ho to unke prices ka sum do. Naam repeat ho sakta hai.
- Ek bhi naam na mile to khaali `optional` do: bill nahi banta.
- Khaali basket ka bill `0` hai.
- Price `0` (free) ya negative (coupon paise ghataata hai) ho sakta hai. Bill zero ya negative ho to bhi bill hai.

`main` likha hua hai. Wo `total` aur number, ya `no bill` print karta hai.
