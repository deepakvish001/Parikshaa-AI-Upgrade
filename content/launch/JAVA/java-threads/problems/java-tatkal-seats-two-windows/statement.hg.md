Ek train mein kuch tatkal seats bachi hain. Kabhi kabhi do booking windows **ek hi pal mein** seats maangti hain.

Seats ek `SeatBox` mein hain. Wo `AtomicInteger` jaisa hai aur usme `get()`, `compareAndSet(expected, update)`, `set(v)`, `addAndGet(d)` aur `getAndAdd(d)` hain.

**`static boolean book(SeatBox seats, int k)` likho.** Agar kam se kam `k` seats bachi hain to unme se `k` lo aur `true` return karo. Warna kuch mat badlo aur `false` return karo. Seats kabhi zero se neeche nahi jaani chahiye, aur jab tak kaafi seats bachi hain koi request fail nahi honi chahiye.

Iske aas paas ka program likha hua hai. Uska `SeatBox` padhne mein dheema hai, isliye dono windows aapke method ke andar ek saath hoti hain.
