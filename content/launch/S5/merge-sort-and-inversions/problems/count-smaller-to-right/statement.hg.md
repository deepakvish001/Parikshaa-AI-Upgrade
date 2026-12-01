Vidyarthi Classes ne negative marking wala ek mock test liya, to score zero se neeche bhi ho sakta hai. Nateeje roll-number ke kram me likhe hain: pehle student 1, aakhir me student `n`.

Nateejon ke baad har student ek hi sawaal poochhta hai: **list me mere baad kitne students ne mujhse kam score kiya?** Sirf strictly kam score ginte hain: baad ka barabar score wala student nahi ginta.

**Har student ke liye print karo ki baad ke kitne students ka score strictly kam hai.** Doosre shabdon me, har `i` ke liye print karo ki kitne `j > i` ke liye `a[j] < a[i]`.

List me `5 · 10^4` students ho sakte hain, to har student ke baad sab ko scan karna bahut dheema hai.

Ek recursive function `countSmaller(a, idx, tmp, cnt, lo, hi)` likho (Python aur C me: `count_smaller`) jo `idx`, student numbers ke array, par merge sort chalaye, unke scores `a[idx[k]]` compare karke. Scores khud kabhi nahi hilte, to `cnt[s]` hamesha student `s` ka hai. Merge karte waqt har student ki ginti me right half ke wo kam scores jodo jo usse pehle nikalte hain.
