Mandir wali sadak par seedhi line me `n` khambe hain, number `1` se `n`. Khambe `i` par jhanda height `h_i` par hai.

Ek visitor khambe `l` ke theek pehle khada hai, uski aankh ki height `e` hai, aur wo khambe `n` ki taraf dekhta hai. Jhanda `i` (jahan `i ≥ l`) tabhi **dikhta** hai jab wo **aankh se strictly ooncha** ho aur **khambe `l` se `i − 1` tak ke har jhande se strictly ooncha** ho.

Do tarah ke events hote hain:

- `1 i v`: khambe `i` ka jhanda height `v` par kar diya jaata hai.
- `2 l e`: visitor poochta hai ki kitne jhande dikhte hain.

**Har type 2 sawaal ka jawab kram se do**, us waqt ki heights ke hisaab se.

Function `countSeen(heights, events)` likho (Python aur C me: `count_seen`) jo jawab lautaye.
