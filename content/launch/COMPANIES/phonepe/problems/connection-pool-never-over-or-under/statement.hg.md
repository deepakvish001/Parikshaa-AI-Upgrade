Ek server ke paas `cap` database connections ka pool hai. Abhi unme se `s` busy hain.

Agle second me `a` requests ek-ek connection **lengi** aur `b` requests ek-ek connection **wapas** dengi. Ye `a + b` events ek-ek karke hote hain, aur unka order abhi kisi ko nahi pata. Saare takes ek jaise hain aur saare give-backs ek jaise, to ek order bas `a` letters T aur `b` letters G ki ek string hai.

Order **safe** tab hai jab har event ke baad busy connections ki ginti kam se kam `0` aur zyada se zyada `cap` ho.

**Safe orders ko gino, modulo `1000000007`.**

Function `safeOrders(cap, s, a, b)` likho (Python aur C me: `safe_orders`).
