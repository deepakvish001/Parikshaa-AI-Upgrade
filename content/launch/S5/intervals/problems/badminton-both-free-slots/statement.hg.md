Meera aur Kabir Pune ki ek hi housing society me rehte hain, aur Sunday ko society ke court par badminton khelna chahte hain. Dono ka din busy hai, to har ek apne **free slots** likhta hai.

Ek slot do numbers `l` aur `r` hai: insaan minute `l` se minute `r` tak free hai. Wo minute `l` ke dauraan free hai, aur jis pal minute `r` shuru hota hai, slot khatam. Har list **saaf** hai: time ke order me hai, aur ek hi insaan ke do slots ke beech hamesha kam se kam 1 minute ka gap hai (ek insaan ke slots na overlap karte hain, na touch).

Wo sirf tab khel sakte hain jab **dono** free hon. Common slot me kam se kam 1 minute hona chahiye: agar Meera ka slot minute 5 par khatam hota hai aur Kabir ka slot minute 5 par shuru hota hai, to wahan unka koi common time nahi.

**Har Sunday ke liye saare common slots time ke order me print karo.** Pehle common slots ki ginti `k` print karo, phir `k` lines me `lo hi`: dono minute `lo` se minute `hi` tak free hain. Agar unka koi bhi common time nahi, to sirf `0` print karo.

Function `commonSlots(a, b)` likho (Python aur C me: `common_slots`) jo Meera ki list `a` aur Kabir ki list `b` ke common slots lautaye. Lists lambi ho sakti hain, isliye Meera ke har slot ko Kabir ke har slot se milaana bahut dheema hai.
