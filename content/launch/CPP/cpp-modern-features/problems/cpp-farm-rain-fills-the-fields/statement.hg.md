Ek farm mein `n` khet hain. Har khet ek `Field` hai jisme `name`, abhi ka `water` aur uski `limit` hai. Har din mausam **har** khet ka paani `rain` se badalta hai. Negative `rain` ka matlab sookha, garam din.

**Function `pair<int, long long> rainDay(vector<Field>& fields, int rain)` likho.** Wo har khet ke paani mein `rain` jodta hai aur khud khet ko badalta hai. `limit` se upar ka paani beh jaata hai, to khet mein theek `limit` bachta hai. Paani kabhi `0` se neeche nahi jaata.

Do values return karo: is din ke baad kitne khet full hain (water `limit` ke barabar), aur is din kul kitna paani beha.

Struct `Field { string name; int water; int limit; };` aur `main` likhe hue hain. `main` tumhare result ko do naamon mein kholta hai.
