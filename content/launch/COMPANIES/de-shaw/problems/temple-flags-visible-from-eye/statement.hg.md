`n` khambe ek line me hain, number `1` se `n`; khambe `i` par jhanda height `h_i` par hai. Do tarah ke events handle karo:

- `1 i v`: khambe `i` ka jhanda height `v` par kar diya jaata hai.
- `2 l e`: visitor khambe `l` ke theek pehle khada hai, aankh ki height `e` hai, aur wo khambe `n` ki taraf dekhta hai. Kitne jhande dikhte hain?

Jhanda `i` (jahan `i ≥ l`) tabhi **dikhta** hai jab wo **aankh se strictly ooncha** ho aur **khambe `l` se `i − 1` tak ke har jhande se strictly ooncha** ho.

**Har type 2 sawaal ka jawab kram se do**, us waqt ki heights ke hisaab se.

Function `countSeen(heights, events)` likho (Python aur C me: `count_seen`) jo jawab lautaye.
