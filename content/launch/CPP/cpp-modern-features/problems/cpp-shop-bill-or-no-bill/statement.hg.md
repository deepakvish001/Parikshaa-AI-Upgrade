Ek dukaan ke price list mein `n` items hain. Price `0` (free) ho sakta hai, aur negative bhi: coupon paise kam karta hai. Customer item ke naamon ki basket laata hai, aur naam repeat ho sakta hai.

**`optional<int> billTotal(const map<string, int>& prices, const vector<string>& basket)` likho.** Agar basket ka **har** naam price list mein hai, to unke prices ka sum return karo. Ek bhi naam na mile to khaali `optional` return karo: bill nahi banta.

Khaali basket ka bill `0` hai. Bill zero ya negative ho sakta hai, phir bhi wo bill hai.

`main` likha hua hai. Wo `total` aur number print karta hai, ya `no bill`.
