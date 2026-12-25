Town library film discs udhaar deti hai. Har disc ka ek genre aur ek title hota hai. Ek hi title do genres mein ho sakta hai; wo do alag films hain.

**Class `FilmShelf` likho** in chaar functions ke saath:

- `void add(const string& genre, const string& title, int copies)` itni copies shelf par rakhta hai.
- `bool lend(const string& genre, const string& title)` ek copy deta hai aur `true` return karta hai. Agar copy nahi hai to kuch nahi badalta aur `false` return karta hai.
- `pair<int, string> look(const string& genre)` batata hai ki is genre ke kitne alag titles ki copy shelf par hai, aur dictionary order mein sabse pehla title kaunsa hai. Koi title na ho to `{0, "-"}`.
- `int genres()` batata hai ki kitne genres ki kam se kam ek copy shelf par hai.

`0` copies wala title shelf par nahi hai. Kisi genre ya title ke baare mein poochne se shelf par kuch nahi aana chahiye. Class ke aas paas ka program likha hua hai.
