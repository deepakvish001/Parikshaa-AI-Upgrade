Temple ke tank ke chaaron taraf `n` jagah (spots) hain, clockwise `0` se `n - 1` tak numbered. Spot `n - 1` ke baad phir spot `0` aata hai. Spots par `m` diye rakhe hain. Ek spot par kai diye ho sakte hain.

Pujari ji sirf ek tarah ki **move** allow karte hain: do bachche ek saath do alag diye uthate hain. Ek diya **ek spot clockwise** jaata hai aur doosra **ek spot anticlockwise**.

Shaam ki aarti ke liye `b` me likhe spots par diye hone chahiye: jo spot kai baar likha hai use utne diye milte hain. Kaunsa diya kahan pahunche, isse farak nahi padta.

**Ye pattern banane ke liye sabse kam moves batao, aur utni moves ka ek plan do, ya batao ki ye nahi ho sakta.** Plan `(i, j, s)` lines ki list hai: move `s` baar karo jisme diya `i` clockwise aur diya `j` anticlockwise jaaye. Zyada se zyada `m` lines use karo. Koi bhi sahi plan chalega.

Function `diyaMoves(n, a, b)` likho (Python aur C me: `diya_moves`). Diya `i` (1 se ginte hue) `a` ke `i`-ve number se shuru hota hai.
