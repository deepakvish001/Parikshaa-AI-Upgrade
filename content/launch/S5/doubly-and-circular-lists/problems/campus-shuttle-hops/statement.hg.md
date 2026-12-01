Ek bade college ke campus me ek ring road hai jis par `n` shuttle stops hain, `1` se `n` tak numbered. Ring par stops number ke kram me nahi hain. Har stop `p` par ek board hai jis par code `code[p]` likha hai, aur `next[p]` batata hai ki uske theek baad kaun sa stop aata hai. Kisi bhi stop se `next` follow karna saare stops ka chakkar lagakar wapas aata hai, ek **circular linked list** ki tarah.

Exam ke time college ek **express shuttle** chalata hai. Ye stops chhodta hai: jahan hai wahan se `s` stops aage jaata hai (`next` ko `s` baar follow karke) aur wahan rukta hai. Ek ride stop `a` se shuru hoti hai aur aise `t` halts karti hai.

Tumhe `q` rides milti hain. **Har ride ke liye us stop ka code print karo jahan shuttle apna aakhri halt karta hai.** Agar ride poore rounds lagati hai, to wo wahin khatam hoti hai jahan shuru hui thi.

Ek function `findStops(n, code, next, queries)` likho (Python aur C me: `find_stops`) jo circle aur rides `(a, s, t)` leta hai aur har ride ke aakhri stop ka code lautata hai. Tum asli nodes bana sakte ho ya arrays seedhe use kar sakte ho; `next[p]` pointer ka kaam karta hai.

> **Note:** `s` aur `t` dono `10^9` tak ho sakte hain. Har hop chalna bahut dheema hai, aur `s · t` `10^18` tak ja sakta hai, jo 32-bit integer me nahi aata.
