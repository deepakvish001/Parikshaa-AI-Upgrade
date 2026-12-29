**`uint64_t flashes(uint32_t l, uint32_t r, uint32_t working)` likho.** **`l` se `r` tak har number ek ek baar** lo, uske wo bits gino jo number mein bhi 1 hain aur `working` mein bhi 1, aur in gintiyon ka jod return karo.

Monitor number ko binary mein 32 lamps par dikhata hai: lamp `b` tab jalta hai jab number ka bit `b` 1 ho. Kuch lamps kharab hain aur kabhi nahi jalte. Mask `working` mein bit `b` tabhi set hai jab lamp `b` sahi chalta hai. Result ye hai ki kul kitni baar koi lamp jala.

Iske aas paas ka program `t` shifts padhta hai aur har ek ka jawab print karta hai.
