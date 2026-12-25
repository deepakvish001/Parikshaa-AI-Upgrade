Ek video-call company ke paas `m` servers hain. Chalti hui call hamesha kisi ek server par hoti hai. Har minute wo us minute me open kisi link par **theek ek hop** leti hai. Link ek taraf ka hota hai, server `i` se server `j`. Server se khud tak ka link matlab call wahin ruk sakti hai.

Open links **`L` minute ke ek rota** ke hisaab se chalte hain. Minute `1` rota ki table `1` use karta hai, minute `2` table `2`, aur aise hi aage. Table `L` ke baad rota phir se shuru hota hai, yaani minute `L + 1` table `1` use karta hai. Table me row `i` ka character `j` tab `1` hota hai jab hop `i → j` open ho.

Call minute `1` se pehle server `1` par hai. **Route** matlab servers ki wo list jin par call jaati hai, har minute ek hop.

Tumhe `q` sawaal milte hain. Har ek me `n` aur `t` hain: **theek `n` minute ke kitne alag routes server `t` par khatam hote hain?** Har jawab modulo `1000000007` print karo. `n = 0` ke liye ek hi route hai, aur wo server `1` par khatam hota hai.

Function `callRoutes(rota, queries)` likho (Python aur C me: `call_routes`) jo jawab usi kram me lautaye.
