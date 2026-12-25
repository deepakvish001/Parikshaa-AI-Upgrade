Film set par `t` editors ka crew clips render karta hai. Assistant kaam deta rehta hai, aur pack-up ke waqt counter band kar deta hai.

**Class `CrewPool` likho**, haath se bana thread pool (`ExecutorService` ya koi aur bana banaya pool nahi):

- `CrewPool(int t)` `t` worker threads start karta hai. Saare jobs yahi `t` threads karte hain.
- `boolean submit(Runnable job)`: job ko ek queue ke peeche daalta hai aur `true` deta hai. `shutdown()` ke baad kuch nahi leta aur `false` deta hai.
- `void shutdown()`: counter band karta hai aur turant laut aata hai. Pehle accept hua har job phir bhi poora hota hai.
- `void await() throws InterruptedException`: `shutdown()` ke baad call hota hai; tab lautta hai jab saare accept hue jobs ho chuke hon aur saare `t` workers khatam ho chuke hon.
- `int failed()`: un jobs ki ginti jo pakke taur par fail hue.

Workers queue ke aage se job lete hain. Agar `job.run()` `RuntimeException` throw kare, to worker zinda rehta hai. **Pehli** failure ke baad wahi job queue ke peeche ek aur koshish ke liye jaata hai, chahe counter band ho chuka ho. Doosri koshish bhi throw kare to job pakka fail. Job khud bhi `submit` call kar sakta hai; rules wahi hain.

Class ke aas paas ka program likha hua hai. Wo pehle saare `t` workers ko busy rakhta hai, `k` jobs deta hai, `shutdown()` call karta hai, baaki jobs deta hai, aur tab workers ko aage jaane deta hai. Ant mein wo doosra crew banata hai, uske workers ke idle hone ka wait karta hai, aur band karta hai.
