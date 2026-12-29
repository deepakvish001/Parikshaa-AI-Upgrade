Tumhe free time slots ki do lists di hain, Meera ki aur Kabir ki. Wo saare time slots print karo jab **dono** free hain.

Ek slot do numbers `l` aur `r` hai: insaan minute `l` se minute `r` tak free hai. Minute `l` shamil hai, aur jis pal minute `r` shuru hota hai, slot khatam. Har list **saaf** hai: time ke order me hai, aur ek insaan ke slots na overlap karte hain na touch (kam se kam 1 minute ka gap hai).

Common slot me kam se kam 1 minute hona chahiye. Meera ka slot minute 5 par khatam ho aur Kabir ka minute 5 par shuru, to wahan koi common time nahi.

**Har Sunday ke liye common slots ki ginti `k` print karo, phir time ke order me `k` lines `lo hi`**: dono minute `lo` se minute `hi` tak free hain. Koi common time na ho to sirf `0` print karo.

`commonSlots(a, b)` function likho (Python aur C me: `common_slots`) jo Meera ki list `a` aur Kabir ki list `b` ke common slots lautaaye. Lists lambi ho sakti hain, isliye ek ke har slot ko doosre ke har slot se milaana bahut slow hai.
