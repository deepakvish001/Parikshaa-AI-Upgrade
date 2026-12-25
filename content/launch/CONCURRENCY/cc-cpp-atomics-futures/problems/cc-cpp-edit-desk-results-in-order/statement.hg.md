Film set ki edit desk par `w` editors aur shots ka dher hai. Shot render karne se ek number milta hai, ya wo exception throw karke fail hota hai. Director ko reports **usi order mein chahiye jisme shots diye gaye**, chahe koi bhi kitni der se bane.

**Function likho** `vector<string> runShots(int w, const vector<function<long long()>>& shots)`:

- Har shot theek ek baar, theek `w` threads ke pool par chalao (calling thread par nahi). Threads ek saath kaam kar sakein.
- Shot `i` ke liye answer ki entry `i` `ok V` hai, jahan `V` lauta hua number, ya `error M`, jahan `M` throw hui exception ka `what()`. Har exception `std::exception` se bani hai, par sab ka type ek nahi.
- Ek shot ka fail hona doosron ko nahi rokta. Function lautne se pehle saare threads join hon.

`std::packaged_task` aur `std::future` use karo.
