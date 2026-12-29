Tumhe roz ke balances `a[0]`, `a[1]`, ..., `a[n-1]` diye hain, jo negative bhi ho sakte hain. Din `i < j` **double trouble** pair hain jab

`a[i] > 2 · a[j]`

**Double trouble pairs ki ginti print karo.** Theek dugna (`a[i] = 2 · a[j]`) nahi ginta. Ghaate me `-3 > 2 · (-2) = -4`, isliye `-3` aur phir `-2` pair **hain**.

`10^5` din ho sakte hain, isliye har pair check karna bahut slow hai. Recursive function `countPairs(a, tmp, lo, hi)` likho (Python aur C me: `count_pairs`) jo `a[lo..hi]` ko merge sort se sort kare aur uske andar ke pairs lautaaye. Dono halves ke beech wale pairs ke liye **merge se pehle alag two-pointer pass** chalao, kyunki merge ka comparison `a[i] <= a[j]` is sawaal ka comparison nahi hai.

Balances size me `2 · 10^9` tak hain, jo 32-bit `int` me aate hain, par `2 · a[j]` `4 · 10^9` tak ja sakta hai, jo nahi aata. Balances aur ginti ke liye 64-bit numbers use karo.
