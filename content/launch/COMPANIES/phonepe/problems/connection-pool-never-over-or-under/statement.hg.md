Ek pool me `cap` database connections hain aur `s` busy hain. Aage `a` requests ek-ek connection **lengi** aur `b` requests ek-ek **wapas** dengi, ek-ek karke, anjaan order me: kul `a + b` events. **Safe orders gino, modulo `1000000007`.**

- Saare takes ek jaise hain aur saare give-backs ek jaise, to order `a` letters T aur `b` letters G ki string hai.
- Order **safe** tab hai jab har event ke baad busy connections kam se kam `0` aur zyada se zyada `cap` hon.

Function `safeOrders(cap, s, a, b)` likho (Python aur C me: `safe_orders`).
