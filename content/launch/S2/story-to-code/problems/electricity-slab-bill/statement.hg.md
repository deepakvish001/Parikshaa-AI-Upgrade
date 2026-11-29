Raipur ka bijli office ek market ki gali ke har meter ka ek bill chhaapta hai: dukaanein, aata chakki aur kuch chhoti factories. Clerk Ramesh ke paas har meter ki reading hai: kitne units use hue.

Office **slabs** me paisa leta hai:

- **pehle 100 units** **3 rupaye** prati unit;
- **agle 200 units** (unit 101 se unit 300 tak) **5 rupaye** prati unit;
- **300 ke baad ka har unit** **8 rupaye** ka;
- iske upar, har meter **50 rupaye ka fixed charge** deta hai.

Har rate sirf **apne slab ke andar ke units** ke liye hai. To 180 units ka bill `3 × 100 + 5 × 80 + 50 = 750` hai, `5 × 180 + 50` nahi.

**Har meter ka bill print karo.**

Do functions likho:

- `billFor(u)` ek meter ka bill lautata hai jo `u` units dikhata hai;
- `allBills(units)` ko readings ka array milta hai aur ye ek naya array lautata hai jisme har meter ka bill usi kram me ho. Ye `billFor` ka use kare.

Baaki program input padhta hai aur `allBills` ka lautaya array ek line me, single spaces ke saath, print karta hai.

Meter 0 units bhi dikha sakta hai; tab bhi wo fixed 50 deta hai. Ek badi factory `10^9` units tak dikha sakti hai, isliye bill lagbhag `8 · 10^9` tak ja sakta hai, jo 32-bit `int` me nahi aata.
