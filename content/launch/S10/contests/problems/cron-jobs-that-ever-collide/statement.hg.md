Ek build server `n` repeating jobs chalata hai. Job `i` pehli baar minute `a[i]` par chalta hai, phir har `p[i]` minute par dobara, hamesha: `a[i]`, `a[i] + p[i]`, `a[i] + 2 * p[i]`, aur aage.

Do jobs **takraate** hain agar kam se kam ek minute aisa ho jab dono chalein.

**Jobs ke wo pairs `(i, j)` (`i < j`) gino jo takraate hain.**

Function `collidingPairs(p, a)` likho (Python aur C me: `colliding_pairs`) jo ye ginti lautaye.
