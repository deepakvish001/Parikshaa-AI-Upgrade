Linked list se har wo node hatao jiske baad kahin strictly badi value hai. List sabse purane notice se sabse naye tak hai: notice `i` ki importance `val[i]` hai, aur `nxt[i]` uske theek baad wala notice hai (`0` matlab koi nahi).

**Ek notice hat-ta hai agar uske baad kahin bhi kisi notice ki importance strictly badi ho.** Baad me barabar importance wala notice use nahi hataata. Saare faisle poori line dekh kar hote hain.

**Ye notices list se hatao aur pehla bachne wala notice return karo.**

Function `dropOutdone(head, nxt, val)` likho (Python aur C me: `drop_outdone`). Sirf `nxt` ke links badlo. `O(n)` time lagao aur koi extra array, stack ya recursion na lo.
