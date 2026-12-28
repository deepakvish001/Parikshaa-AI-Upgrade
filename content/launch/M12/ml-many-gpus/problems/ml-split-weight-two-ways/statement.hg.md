Network ka ek block itna chauda hai ki ek **shed** (ek machine) mein nahi aata. Ek tukde mein wo ye nikaalta

$$Y = \max(0,\ X W_1 + b_1)\, W_2 + b_2$$

`X` ka shape `(n, d)` hai, `W1` ka shape `(d, f)`, `b1` ka shape `(f,)`, `W2` ka shape `(f, o)` aur `b2` ka shape `(o,)`. `max` har number par alag alag lagta hai.

Beech ke `f` columns kram se `k` sheds ko diye jaate hain: shed 0 pehle `cuts[0]` columns dekhta hai, shed 1 agle `cuts[1]`, aur aise hi aage. Kisi shed ko ek bhi na mile, ye ho sakta hai. `W1`, `b1` aur `W2` mein se shed ke paas **sirf wahi numbers hain jo uske apne beech ke columns ko chhoote hain**. Poora `X` har shed ke paas hai.

Har shed akela kaam karta hai aur `(n, o)` shape ki ek table banata hai, uska **part**. Saare sheds ke parts jodne par, aur us sum mein `b2` jodne par, `Y` milna chahiye. `b2` kisi part mein nahi hai. Jis shed ke paas beech ka column nahi, uska part zeros se bhara hai.

Phir belts chalti hain. Pehla shed jiske paas beech ka column hai, **collector** hai.

1. Baaki har shed jiske paas beech ka column hai, apna poora part collector ko bhejta hai. Jinke paas nahi hai, wo kuch nahi bhejte.
2. Collector `Y` poora karta hai aur use pura ka pura baaki `k - 1` sheds mein se har ek ko bhejta hai.

**`split_block(X, W1, b1, W2, b2, cuts)` likho.** Teen cheezein return karo: parts, `(k, n, o)` shape ke ek array mein, table `Y`, aur belts par kul kitne numbers chale. Inputs ko mat badalna.
