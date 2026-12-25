Hostel mess mein `s` rotiyan bachi hain. Alag alag windows par students ek saath roti maangte hain, har window apne thread mein.

**Class `RotiCounter` likho.** Ise `RotiCounter(store)` se banate hain, jahan `store.get()` bachi rotiyon ki ginti padhta hai aur `store.put(v)` likhta hai. Iska method `take(k)` ye karta hai: agar kam se kam `k` rotiyan bachi hain to `k` ghata kar `True` return karta hai; warna kuch nahi badalta aur `False` return karta hai. Do threads `take` ko ek saath call kar sakte hain, aur answers aise hone chahiye jaise ek call poori chali ho aur phir doosri.

Class ke aas paas ka program likha hua hai. Wo requests ko jodon mein leta hai: 1 aur 2, phir 3 aur 4, aur aise hi aage. Jode ki doosri request tab aa sakti hai jab pehli abhi chal rahi ho, aur tab wo baad wali maani jaati hai. Jo program kabhi aage nahi badh sakta wo `STUCK` print karta hai.
