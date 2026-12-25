Gaon ke borewell ke chaaron taraf `n` plots ek ring me hain. Plot `i`, plot `i+1` ke bagal me hai, aur plot `n`, plot `1` ke bagal me hai. Plot `i` ko harvest karne se din ka profit `a[i]` se badalta hai (ye negative bhi ho sakta hai).

Harvester **runs** lagata hai. Ek run ring par lagataar padosi plots ka group hai, aur wo plot `n` se plot `1` par ja sakta hai. Do alag runs ke beech kam se kam ek bina harvest wala plot hona chahiye. Ring ka kam se kam ek plot hamesha bina harvest rehta hai.

Contract kehta hai ki harvester ko **theek `k` runs** lagane hain. **Sabse bada total profit nikaalo.**

Function `bestRuns(n, k, a)` likho (Python aur C me: `best_runs`) jo ye profit lautaye.
