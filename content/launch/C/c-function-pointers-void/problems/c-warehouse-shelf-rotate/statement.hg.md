Ek warehouse ki shelf mein `n` jagah hain. Clerk uski do rows rakhta hai: weights (`int`) ki row aur crates ki row. Crate hai `struct Crate { char code[12]; int qty; }`. Ek turn kisi ek row ki jagah `l` se `r` tak leta hai aur sab kuch `k` jagah left khiskata hai; jo `l` se girta hai wo `r` par wapas aata hai.

**Do functions likho jo kisi bhi type ke item par chalein.**
- `void swapBytes(void *a, void *b, size_t size)` `size` bytes ke do items adla badli karta hai.
- `void rotateLeft(void *base, size_t n, size_t size, size_t k)` `base` se shuru `n` items ko `k` jagah left ghumata hai. `k`, `n` se bahut bada ho sakta hai. `n` kam se kam 1 hai.

`main` likha hua hai. Har turn ke baad wo batata hai ki jagah `l` par ab kya hai, aur ant mein dono rows print karta hai.
