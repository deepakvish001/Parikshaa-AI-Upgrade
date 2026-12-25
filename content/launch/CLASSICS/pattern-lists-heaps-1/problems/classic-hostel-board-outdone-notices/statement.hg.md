Hostel ke notice board par notices ek line me lage hain, baayein sabse purana aur daayein sabse naya. Program me ye line ek **linked list** hai: notice `i` ki importance `val[i]` hai, aur `nxt[i]` uske theek baad wala notice hai (`0` matlab koi nahi).

Warden board saaf karna chahte hain. **Ek notice hata diya jaata hai agar uske baad kahin bhi kisi notice ki importance strictly badi ho.** Baad me barabar importance wala notice use nahi hataata. Saare faisle poori line dekh kar hote hain.

**Ye notices list se hatao aur pehla bachne wala notice return karo.**

Function `dropOutdone(head, nxt, val)` likho (Python aur C me: `drop_outdone`). Sirf `nxt` ke links badlo. `O(n)` time lagao aur koi extra array, stack ya recursion na lo.
