`k` size ka token board design karo jisme dono siron se tokens jod aur hata sakein.

Board token numbers ki ek line dikhata hai aur usme `k` ki jagah hai. **Bhara** ho to ek sire par jodne se **doosre** sire ka token bahar ho jaata hai.

**Class `TokenBoard` banao.**

- `TokenBoard(k)` khaali board banata hai.
- `pushLeft(x)` aur `pushRight(x)` us sire par token `x` jodte hain. Dono bahar hua token lautate hain, ya `-1` agar koi bahar nahi hua.
- `popLeft()` aur `popRight()` us sire ka token hatakar lautate hain, ya `-1` agar board khaali hai.
- `total()` board ke saare tokens ka sum lautata hai (khaali ho to `0`).

Python aur C me naam `push_left`, `push_right`, `pop_left`, `pop_right` aur `total` hain. Program operations padhta hai aur har call ka jawab print karta hai.
