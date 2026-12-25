Hospital ward ka monitor token number ko binary mein 32 lamps par dikhata hai: lamp `b` tab jalta hai jab number ka bit `b` 1 ho. Kuch lamps kharab hain aur kabhi nahi jalte. Mask `working` mein bit `b` tabhi set hai jab lamp `b` sahi chalta hai.

Ek night shift mein monitor **`l` se `r` tak har number ek ek baar** dikhata hai.

**`uint64_t flashes(uint32_t l, uint32_t r, uint32_t working)` likho** jo return kare ki kul kitni baar koi lamp jala: har dikhaye gaye number ke jale lamps ki ginti ka jod.

Iske aas paas ka program `t` shifts padhta hai aur har ek ka jawab print karta hai.
