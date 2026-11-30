**Circular array.** Ek mandir ke parikrama path par food stalls ek gol ghere me hain. To ek block aakhri stall se ghoom kar pehle tak aa sakta hai. Agar best block ghoomta nahi, to plain Kadane use dhoondh leta hai. Ghoomne wala block beech ka 1 normal block chhod deta hai, to **sabse bura** block chhodo. Jawab `max(plainBest, total - worstBlock)` hai. `worstBlock` Kadane se milta hai, max ki jagah min ke saath.

1 guard hai. Agar har number negative hai, to `total - worstBlock` 0 hai, jo khaali block hai. Tab `plainBest` lautao.

Ring `6, -2, -9, 4, 3, -8, 5` par plain Kadane 7 deta hai, 4 + 3 se. Total -1 hai. Sabse bura block -12 hai, -2 se -8 tak. To ghoomne wala jawab -1 - (-12) = 11 hai. Ye 5 + 6 hai, jod ke aar-paar.

**Maximum product.** Ek mobile game tumhare score ko block ke har number se guna karta hai. Negative number sign palat deta hai, to sabse chhota product sabse bada ban sakta hai. `i` par khatam hone wale blocks ki 2 values rakho: `hi`, sabse bada product, aur `lo`, sabse chhota. Jab `x < 0` ho, pehle dono ko swap karo. Phir `hi = max(x, hi * x)` aur `lo = min(x, lo * x)`. 0 dono ko 0 kar deta hai, to uske paar kuch nahi jaata. `3, -2, 4, -1, 0, 5, -6, -2` ke liye jawab 60 hai, 5 · -6 · -2 se. Products tezi se badhte hain: 64 bits use karo aur limits jaancho.

**Kam se kam k lambai.** Kavya ke gym plan ko kam se kam 3 din ka stretch chahiye. Akela Kadane 1 shaandaar din chun sakta hai. Iski jagah prefix sums lo: `a[l..r-1]` ka jod `P[r] - P[l]` hai. Har `r ≥ k` ke liye, `l ≤ r - k` wala sabse chhota `P[l]` ghatao. `r` badhte hue wo minimum rakhte jaao, to ye O(n) hi rehta hai. `-2, 8, -5, -4, 3, 1, -1, 2` ke liye koi bhi lambai 1 din se 8 deti hai. Kam se kam 3 din 5 dete hain, 3 + 1 - 1 + 2 se.

**Hal kiya udaharan 3** teeno 3 variants chalata hai.
