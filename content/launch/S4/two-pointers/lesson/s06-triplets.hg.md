School trip par canteen `40 20 30 50 20 10 60 30 40 50` rupees me snacks bechti hai. Har bachche ko 3 snacks par theek 100 kharch karne hain. 3 prices ke kaunse alag sets chalte hain?

Brute force har triple aazmata hai: O(n^3). Ek behtar plan:

1. Prices sort karo: `10 20 20 30 30 40 40 50 50 60`.
2. Pehla snack `a[i]` **fix** karo, ek-ek karke.
3. Ab `a[i+1..n-1]` me se 2 snacks chahiye jinka jod `100 - a[i]` ho. Ye pair wali problem hai, to us hisse par two pointers chalao.

Har `i` O(n) leta hai, to kul O(n^2) hai, plus sort.

**Duplicates** mushkil hissa hain. Hume prices ke alag sets chahiye, alag positions nahi. 3 jagah copies chhodo:

- Agar `a[i] == a[i-1]`, to is `i` ko chhodo. Ye wahi sets dobara dhoondhega.
- Match ke baad `l` ko `a[l]` ki copies ke paar le jaao, aur `r` ko `a[r]` ki copies ke paar.
- Phir dono pointers ko ek baar aur badhao, nayi values tak.

Bound pehle rakho: `while (l < r && a[l] == a[l+1]) l++;`. Agar `a[l+1]` pehle aaye, to wo end ke paar padh sakta hai.

**Hal kiya udaharan 4** 6 alag triplets print karta hai, `10 + 30 + 60` se `30 + 30 + 40` tak. `20 + 20 + 60` theek hai: 20 ke 2 snacks hain.

4 numbers ke liye 2 fix karo aur two pointers chalao: O(n^3). Aam taur par k numbers O(n^(k-1)) lete hain.
