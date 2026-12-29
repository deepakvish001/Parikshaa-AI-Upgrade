`n` numbers ko theek isi merge sort se sort karo, aur uske **jumps** gino. `a[lo..hi]` (dono sire shamil) sort karne ke liye:

- `lo >= hi` ho to pehle se sorted hai;
- warna `mid = (lo + hi) / 2`, neeche round karke. `a[lo..mid]` sort karo, phir `a[mid+1..hi]`, phir dono ko **merge** karo.

Merge me left half par pointer `i`, right half par `j`, aur ek buffer `tmp` hai. Jab tak dono halves me numbers hain:

- `a[i] <= a[j]` ho to `a[i]` agla (**tie left ko**);
- warna `a[j]` agla. Ye ek **jump** hai.

Ek half khaali ho to doosre ka baaki copy karo (koi jump nahi). Phir `tmp[lo..hi]` ko `a[lo..hi]` me wapas copy karo.

**Sorted numbers aur kul jumps print karo.**

Jump 1 ginta hai, chahe wo kitne bhi left numbers paar kare. `30 40 10 20` me jawab 2 jumps hai (10 aur 20), na ki kram se bahar wale 4 pairs.

Recursive function `sortCount(a, tmp, lo, hi)` likho (Python aur C me: `sort_count`) jo `a[lo..hi]` sort kare aur uske andar ke jumps lautaaye. `tmp` ek hi baar banao, size `n` ka, aur har call ko wahi do.
