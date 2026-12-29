**Do functions likho jo kisi bhi type ke item par chalein.**
- `void swapBytes(void *a, void *b, size_t size)` `size` bytes ke do items adla badli karta hai.
- `void rotateLeft(void *base, size_t n, size_t size, size_t k)` `base` se shuru `n` items ko `k` jagah left ghumata hai. Jo aage se girta hai wo end mein wapas aata hai. `k`, `n` se bahut bada ho sakta hai. `n` kam se kam 1 hai.

Ye shelf ki do rows par use hote hain: weights (`int`) aur crates, `struct Crate { char code[12]; int qty; }`. Ek turn kisi ek row ki jagah `l` se `r` tak leta hai aur unhe ghumata hai.

`main` likha hua hai. Har turn ke baad wo batata hai ki jagah `l` par ab kya hai, aur ant mein dono rows print karta hai.
