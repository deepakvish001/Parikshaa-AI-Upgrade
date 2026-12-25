Ek post office bachat khaaton ki do tarah ki passbook rakhta hai. **Pehli book** mein har entry likhi hoti hai: jama positive, nikaasi negative. **Doosri book** mein sirf har entry ke baad ka balance hota hai. Clerk ek ko doosri mein badalna chahta hai. Khaata zero se neeche bhi ja sakta hai.

**Do functions likho.**

- `vector<long long> balancesAfter(long long opening, const vector<int>& entries)` `opening` se shuru karke har entry ke baad ka balance return karta hai.
- `vector<long long> entriesFrom(long long opening, const vector<long long>& balances)` `opening` se shuru karke wo entries return karta hai jinse ye balances bante hain.

Balance `int` ki seema se bahut bada ho sakta hai.
