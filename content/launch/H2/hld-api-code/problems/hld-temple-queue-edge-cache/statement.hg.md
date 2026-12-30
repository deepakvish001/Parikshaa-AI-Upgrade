**Class `Edge` likho, yatriyon ke paas ka ek cache jo pahaadi mandir ki site ke page requests ka jawab de aur origin server ko tabhi call kare jab niyam kahein.**

Program ek `Edge(fetch, refresh)` banata hai aur `get(now, path, headers)` call karta hai. `now` seconds me hai aur kabhi peeche nahi jaata; `headers` ek dict hai. `(mark, body)` lautao.

**Origin tak do raaste.** `fetch(path, headers)` turant response lautata hai. `refresh(path, headers, done)` kuch nahi lautata; program baad me `done(now, response)` call karta hai; refresh fail hua ho to `response` `None` hai.

**Response** ek dict hai: `body`, `max_age`, `swr` (dono seconds me), `vary` (header ke naamon ki list) aur `no_store` (true ya false).

**Kaunsi copy chalegi.** Copy usi path ki us request ka jawab deti hai jisme `vary` ke har header ki value wahi ho; jo header copy wali request me nahi tha, wo nayi request me bhi nahi hona chahiye. Naam aur values theek waise hi milaye jaate hain jaise likhe hain. Ek path ke saare responses ka `vary` ek hi hota hai.

**`get`** copy ki umar dekhta hai, yaani `now` minus uske store hone ka samay:

- umar `< max_age`: `hit` aur uski body lautao.
- warna, umar `< max_age + swr`: `stale` aur uski body lautao. Agar is copy ka koi refresh abhi raaste me nahi hai, to isi request ke liye `refresh` bhi call karo.
- warna, ya copy na ho: purani copy hatao, `fetch` call karo, response ko `now` par store karo, aur `miss` aur uski body lautao.

**Jab `done` aaye:** agar is beech kisi miss ne wo copy hata di hai, to response ko chhod do. Agar wo `None` hai, to copy waisi hi rehti hai, aur agla stale jawab naya refresh shuru karta hai. Warna response copy ki jagah leta hai, aur `done` ke saath aaye `now` par store hota hai.

**`no_store`:** aisa response kabhi store mat karo. Refresh se aaye to bhi wo purani copy ko hata deta hai.

**Java, C++ aur JavaScript me.**

- `headers` strings ka map hai: Java me `Map<String, String>`, C++ me `map<string, string>`, JavaScript me `Map` (`headers.get(name)`).
- Response me wahi naam hain jo statement me hain: Java me `response.max_age()`, C++ aur JavaScript me `response.max_age`. Refresh fail hua ho to `response` Java aur JavaScript me `null` hai, aur C++ me `nullopt`.
- `get` Java aur C++ me `Answer` lautata hai, aur JavaScript me array `[mark, body]`.
- Java: functions ko aise call karo: `fetch.call(path, headers)` aur `refresh.call(path, headers, done)`; `done` ek lambda ho sakta hai, jise `now` aur `response` milte hain.
