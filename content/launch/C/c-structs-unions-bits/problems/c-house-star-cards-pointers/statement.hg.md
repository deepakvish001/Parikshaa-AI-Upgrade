Class ke har bachche ke paas ek card hai jisme `stars` aur `points` hain. Har 100 points turant ek star ban jaate hain, isliye kisi bhi badlaav ke baad card par 100 se kam points hote hain.

**Type `typedef struct { int stars; int points; } Card;` hai. Teen functions likho:**

- `void award(Card *c, int p)` us **card mein** `p` points jodta hai jise `c` point karta hai.
- `Card preview(Card c, int p)` batata hai ki `p` points ke baad card kaisa dikhega. Asli card waisa hi rehta hai.
- `int give_star(Card *from, Card *to)` ek star ek card se doosre card par le jaata hai aur 1 return karta hai. Agar `from` par koi star nahi hai to kuch nahi badalta aur 0 return hota hai. Dono pointers ek hi card ko point kar sakte hain; tab card nahi badalta, aur star ho to jawab phir bhi 1 hai.

Program cards padhta hai, har request par tumhare functions call karta hai aur result print karta hai.
