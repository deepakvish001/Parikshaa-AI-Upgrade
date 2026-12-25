Ek badminton hall me `k` courts hain, number `1` se `k`. Minute `0` par saare courts saaf aur khaali hain. `n` groups aate hain, usi order me diye gaye hain jis order me wo desk par pahunchte hain. Group `i` minute `a` par aata hai, `d` minute khelna chahta hai, aur zyada se zyada `p` minute intezaar kar sakta hai.

Jab group court chhodta hai, to court par `c` minute pochha lagta hai. Court minute `0` par **ready** hota hai, aur jo game minute `e` par khatam ho, uske baad court minute `e + c` par phir ready hota hai.

Desk groups ko ek-ek karke, diye gaye order me dekhta hai:

- Agar minute `a` par kuch courts ready hain (theek `a` par ready bhi chalega), to group **sabse chhote number** wala court leta hai aur turant shuru karta hai.
- Warna desk wo court chunta hai jo sabse pehle ready hoga (tie me sabse chhota number). Agar group ko uske liye zyada se zyada `p` minute rukna pade, to court unke naam book ho jata hai aur court ready hote hi game shuru hota hai.
- Warna group ghar chala jata hai. Koi court nahi badalta.

**Har group ke liye batao ki wo kis number ke court par khelta hai, ya `0` agar wo ghar chala jata hai.**

Function `assignCourts(n, k, c, a, d, p)` likho (Python aur C me: `assign_courts`) jo `n` numbers lautaye.
