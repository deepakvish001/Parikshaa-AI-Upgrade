**Function likho** `vector<string> runShots(int w, const vector<function<long long()>>& shots)`. Shot ek number lautata hai, ya exception throw karta hai.

- Har shot theek ek baar, theek `w` threads ke pool par chalao (calling thread par nahi). Threads ek saath kaam kar sakein.
- Shot `i` ke liye answer ki entry `i` `ok V` hai, jahan `V` lauta hua number, ya `error M`, jahan `M` exception ka `what()`. Har exception `std::exception` se bani hai, par sab ka type ek nahi.
- Entries **usi order mein hain jisme shots diye gaye**, chahe koi der se bane.
- Ek shot ka fail hona doosron ko nahi rokta. Function lautne se pehle saare threads join hon.

`std::packaged_task` aur `std::future` use karo.
