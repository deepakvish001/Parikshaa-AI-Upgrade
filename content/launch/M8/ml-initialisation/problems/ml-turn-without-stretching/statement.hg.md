Random matrix ko orthogonal shuru ke weights banao, aur naapo ki wo ek vector ko kitna kheenchte hain.

`A` mein `m` rows aur `n` columns hain. Uski **chhoti side** vectors $a_1, \dots, a_k$ deti hai, $k = \min(m, n)$: $m \ge n$ par **columns**, $m < n$ par **rows**. Unse ek list $q_1, \dots, q_k$ banti hai jise teen rules fix karte hain:

- har $q_i$ ki length 1 hai, aur koi bhi do right angle par hain;
- $q_i$ sirf $a_1, \dots, a_i$ ka weighted sum hai, to $q_1$, $a_1$ ki seedh mein hai;
- dot product $q_i \cdot a_i$ **positive** hai.

Theek ek list teeno nibhati hai. $W$ ka shape `A` jaisa hai; uske columns ($m \ge n$) ya rows ($m < n$) order mein $g\,q_1, \dots, g\,q_k$ hain, $g$ yaani `gain`.

`n` numbers wale vector $x$ ke liye:

$$\text{stretch} = \frac{\|W x\|}{\|x\|}$$

jahan $\|x\|$ squares ke sum ka root hai. $x$ saare zeros ho to stretch `0` hai.

**`turn_only(A, gain, x)` likho.** `A` `(m, n)` shape ka float array hai aur `x` ka shape `(n,)`. `W` aur stretch return karo. Inputs ko mat badalna.
