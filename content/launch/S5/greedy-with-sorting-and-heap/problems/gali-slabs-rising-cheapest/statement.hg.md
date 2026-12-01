Varanasi ke ek purane hisse me ek tang gali main road se ek mandir tak chadhti hai. Usme `n` patthar ke slabs ek line me bichhe hain. Slab `i` (road se ginkar) `a[i]` centimetre ooncha hai.

Municipal engineer chahta hai ki gali buzurgon ke liye surakshit ho: road se mandir ki taraf chalte hue koi slab apne pichhle slab se **kabhi neecha na ho**. To nayi unchaiyan `b[0], b[1], ..., b[n-1]` ko `b[0] ≤ b[1] ≤ ... ≤ b[n-1]` maanna chahiye. Saath-saath barabar unchaiyan theek hain.

Mazdoor slab ko ooncha (masala jodkar) ya neecha (chhenni se) kar sakte hain. Slab ki unchai 1 centimetre badalne me, upar ya neeche, ₹1 lagta hai. To kul kharch `|a[0] - b[0]| + |a[1] - b[1]| + ... + |a[n-1] - b[n-1]|` hai. Nayi unchaiyan koi bhi poore numbers ho sakti hain.

**Har gali ke liye sabse chhota kul kharch print karo.**

Agar slabs pehle se non-decreasing hain, to jawab 0 hai.

`t` galiyan hain (test cases). Function `cheapestCost(a)` likho (Python aur C me: `cheapest_cost`) jo ek gali ka jawab lautaye. `10^5` tak slabs aur `10^5` tak alag unchaiyon ke saath, har slab aur har unchai par table bahut slow hai. Kharch `2^31` paar kar sakta hai: 64-bit integers lo.
