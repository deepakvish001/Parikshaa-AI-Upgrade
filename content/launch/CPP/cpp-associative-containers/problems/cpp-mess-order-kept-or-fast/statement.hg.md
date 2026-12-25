Hostel mess likhta hai ki har student par kitne rupaye udhaar hain. Warden book ko names ke dictionary order mein padhta hai, ek baar mein ek student.

**Class `MessBook` likho** in functions ke saath:

- `void eat(const string& name, int rupees)` `name` ke dues mein jodta hai.
- `long long dues(const string& name)` batata hai ki `name` par kitna udhaar hai, ya book mein na ho to `0`. Isse naam book mein likha nahi jaana chahiye.
- `bool pay(const string& name)` `name` ko book se hata kar `true` return karta hai, ya naam na ho to `false`.
- `string after(const string& word)` book ka wo pehla naam deta hai jo dictionary order mein `word` ke **baad** aata hai, ya `none`. `word` ka book mein hona zaroori nahi.
- `int people()` batata hai ki book mein kitne names hain.

Class ke aas paas ka program likha hua hai. Saari requests mili juli aati hain, isliye har function tez hona chahiye.
