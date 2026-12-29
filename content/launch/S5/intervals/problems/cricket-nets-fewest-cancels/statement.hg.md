Tumhe ek cricket practice net ki bookings di hain. Kam se kam kitni bookings cancel karni padengi taaki bachi hui koi do bookings clash na karein, wo nikaalo.

Ek booking do numbers `l` aur `r` hai: batch minute `l` se minute `r` tak net use karta hai. Minute `l` ke dauraan wo net me hai, aur jis pal minute `r` shuru hota hai, chala jaata hai. Do bookings **clash** karti hain jab dono batch ek hi minute me net me honge. Isliye ek batch minute 30 par shuru ho sakta hai jab doosra minute 30 par nikalta hai.

**Har din ke liye, kam se kam kitni bookings cancel karni hongi, wo print karo.** Koi do bookings clash na karein to `0` print karo.

`fewestCancels(bookings)` function likho (Python aur C me: `fewest_cancels`) jo ek din ka ye number lautaaye. Bookings kisi bhi order me hain, aur ek hi booking ek se zyada baar aa sakti hai (uski do copy aapas me clash karti hain). Ek din me `5 · 10^4` tak bookings ho sakti hain, isliye bookings ke har jode ko try karna bahut slow hai.
