Desk par aane ke kram me groups ko courts do, aur batao har ek ko kaunsa court mila. `k` courts hain, number `1` se `k`, minute `0` par sab khaali. `n` me se group `i` minute `a` par aata hai, `d` minute khelna chahta hai, aur zyada se zyada `p` minute rukta hai.

Group ke jaane ke baad court par `c` minute pochha lagta hai. Court minute `0` par **ready** hai, aur minute `e` par khatam hue game ke baad minute `e + c` par phir ready.

Desk groups ko ek-ek karke, diye order me dekhta hai:

- Minute `a` par kuch courts ready hain (theek `a` par bhi chalega) to group **sabse chhote number** wala court leta hai aur turant shuru karta hai.
- Warna wo court chuno jo sabse pehle ready hoga (tie me chhota number). Group ko uske liye zyada se zyada `p` minute rukna pade to court book ho jaata hai aur ready hote hi game shuru.
- Warna group ghar chala jaata hai. Koi court nahi badalta.

**Har group ke liye court ka number batao, ya `0` agar wo ghar jaata hai.**

Function `assignCourts(n, k, c, a, d, p)` likho (Python aur C me: `assign_courts`) jo `n` numbers lautaye.
