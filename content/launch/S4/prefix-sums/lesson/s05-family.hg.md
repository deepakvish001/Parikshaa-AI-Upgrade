Ye trick har us chalte jod par kaam karti hai jise tum "undo" kar sako. Jo jodte ho use badlo, aur naya auzaar mil jaata hai.

**Prefix count.** Jab value me koi khaas baat ho to 1 jodo, aur na ho to 0. Phir `cnt[r] - cnt[l-1]` batata hai ki `a[l..r]` me kitni values mel khaati hain. Udaharan: monsoon ke 10 dinon ki baarish mm me. Jis din baarish 0 se zyada ho, wo din baarish wala hai. Ab "din 2 se din 7 tak kitne din baarish hui?" sirf 1 ghataav hai. Yahi trick even numbers, string ke vowels, ya pass hue students ginti hai.

**Average.** `a[l..r]` ka average `sum(l, r) / (r - l + 1)` hai. Jod `pre` se aata hai. Length `r - l + 1` hai, `r - l` nahi.

**Prefix XOR.** XOR ki ek kaam ki baat hai: `x ^ x = 0`. To XOR khud ko undo karta hai, jaise minus plus ko undo karta hai. `px[i] = px[i-1] ^ a[i]` banao. Phir `a[l..r]` ka XOR `px[r] ^ px[l-1]` hai. 1 se `l-1` tak ka hissa dono me aata hai aur kat jaata hai.

**Prefix max aur min.** Tum `best[i] = max(best[i-1], a[i])` rakh sakte ho. Ye "`a[1..r]` me sabse badi value" ka jawab deta hai, yaani 1 se shuru hone wali range. Par max ka koi undo nahi. Maan lo tumhe din 1 se 9 ka max aur din 1 se 4 ka max pata hai. Phir bhi din 5 se 9 ka max nahi pata. To prefix max kisi bhi range `l..r` ka jawab nahi de sakta. Range max ke liye doosre auzaar chahiye, sparse table ya segment tree, aage ke stages me.

Yaad rakhne ka niyam: **ghataav tab chalta hai jab operation undo ho sake.** Sum (minus ke saath), count aur XOR undo ho sakte hain. Max, min aur GCD nahi.

**Hal kiya udaharan 2** baarish wale din ginta hai, prefix XOR leta hai, aur baarish ka prefix max banata hai.
