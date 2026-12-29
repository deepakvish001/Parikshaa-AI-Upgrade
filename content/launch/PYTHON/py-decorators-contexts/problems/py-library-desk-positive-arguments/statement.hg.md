Aisa decorator likho jo call rok de jab koi argument positive whole number na ho.

**`positive_only(fn)` likho.** Jo function ye return karta hai wo call tabhi maanta hai jab **pass kiya gaya har argument**, position se ho ya naam se, `0` se bada poora number (`int`) ho. `True` aur `False` nahi chalte, `3.0` jaisa decimal ya koi word bhi nahi.

Sahi call par `fn` ko wahi arguments do aur jo wo return kare wahi return karo. Galat call par `ValueError` raise karo; `fn` **bilkul nahi** chalna chahiye.

Program `issue(member, book)` aur `renew(member, book, days=7)` ko decorate karta hai, calls karta hai, aur har `ValueError` par `rejected` print karta hai. Ant me wo batata hai ki asli functions kitni baar chale aur kitni books bahar hain.
