Meera and Kabir live in the same housing society in Pune, and on Sunday they want to play badminton on the society court. Both of them have a busy day, so each one writes down their **free slots**.

A slot is two numbers `l` and `r`: the person is free from minute `l` up to minute `r`. They are free during minute `l`, and the slot is over at the moment minute `r` starts. Each list is **clean**: it is in time order, and between two slots of the same person there is always a gap of at least 1 minute (slots of one person never overlap and never touch).

They can play only when **both** are free. A common slot must have at least 1 minute: if Meera's slot ends at minute 5 and Kabir's slot starts at minute 5, they have no common time there.

**For each Sunday, print all common slots in time order.** First print the number of common slots `k`, then `k` lines with `lo hi`: both are free from minute `lo` up to minute `hi`. If they have no common time at all, print only `0`.

Write the function `commonSlots(a, b)` (in Python and C: `common_slots`) that returns the common slots of Meera's list `a` and Kabir's list `b`. The lists can be long, so checking every slot of Meera against every slot of Kabir is too slow.
