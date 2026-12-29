**`static boolean book(SeatBox seats, int k)` likho** jo bachi tatkal seats mein se `k` book kare, tab bhi jab do windows ek hi pal mein maangein.

Seats ek `SeatBox` mein hain. Wo `AtomicInteger` jaisa hai aur usme `get()`, `compareAndSet(expected, update)`, `set(v)`, `addAndGet(d)` aur `getAndAdd(d)` hain.

Agar kam se kam `k` seats bachi hain to unme se `k` lo aur `true` return karo. Warna kuch mat badlo aur `false` return karo. Seats kabhi zero se neeche nahi jaani chahiye, aur jab tak kaafi seats bachi hain koi request fail nahi honi chahiye.

Iske aas paas ka program likha hua hai. Uska `SeatBox` padhne mein dheema hai, isliye dono windows tumhare method ke andar ek saath hoti hain.
