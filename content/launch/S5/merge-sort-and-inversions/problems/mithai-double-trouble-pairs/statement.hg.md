Meena Shree Ganesh mithai shop ka hisaab rakhti hai. Tyohaar ke mausam ke har din wo us din ka **balance** likhti hai: halwaiyon aur suppliers ko dene ke baad bacha paisa. Balance positive (munafa) ya negative (nuksaan) ho sakta hai.

Uske chacha ko sirf badi giraavat ki chinta hai. Wo do dinon `i < j` ko **double trouble** jodha kehte hain jab pehle ka balance baad wale ke do guna se zyada ho:

`a[i] > 2 · a[j]`

Theek do guna nahi ginta: `a[i] = 2 · a[j]` jodha nahi hai. Nuksaan ke saath dhyan rakho: `-3 > 2 · (-2) = -4`, to din `-3` aur phir `-2` jodha **hain**, jabki `-3`, `-2` se chhota hai.

**Double trouble jodon ki ginti print karo.**

Ek mausam me `10^5` din ho sakte hain, to har jodha jaanchna bahut dheema hai. Ek recursive function `countPairs(a, tmp, lo, hi)` likho (Python aur C me: `count_pairs`) jo `a[lo..hi]` ko merge sort se sort kare aur uske andar ke jode lautaye. Dono halves ke aar-paar ke jodon ke liye **merge se pehle ek alag two-pointer pass** use karo, kyunki merge ka apna comparison `a[i] <= a[j]` is sawaal ka comparison nahi hai.

Balance size me `2 · 10^9` tak jaate hain, jo 32-bit `int` me aata hai, par `2 · a[j]` `4 · 10^9` tak pahunch sakta hai, jo nahi aata. Balances aur ginti ke liye 64-bit numbers lo.
