Kochi ke ek lambe flyover me `n` sections hain. Repair teams us par barriers lagati hain aur baad me hata leti hain. Minute `0` par kahin koi barrier nahi hai.

`q` events hote hain. Har event ka apna minute `t` hai, aur ek event se agle event tak minute kabhi ghatta nahi.

- `1 t l r`: ek team `l` se `r` tak har section par ek naya barrier lagati hai.
- `2 t k`: event number `k` wali team apne barriers hata leti hai, har us section se ek jahan usne lagaya tha. Event `k` type 1 ka ek pehle wala event hai, aur har team zyada se zyada ek baar jaati hai.
- `3 t l r`: ek sawaal, neeche dekho.

Ek hi section par ek saath kai teams ke barriers ho sakte hain. Koi barrier na ho to section khula hai. Do ya zyada hon to band hai. **Theek ek barrier ho to section slow hai.**

Sawaal ke liye `l` se `r` tak har section lo aur gino ki minute `0` se minute `t` tak wo kitni der slow raha. **In samayon ka jod print karo.** Jo haalat minute `a` par shuru hokar minute `b` par khatam hoti hai, wo `b − a` minute chalti hai.

Function `slowMinutes(n, events)` likho (Python aur C me: `slow_minutes`) jo jawab kram se lautaye.
