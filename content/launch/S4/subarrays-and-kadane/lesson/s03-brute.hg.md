0-based indexes lo: array `a[0..n-1]` hai.

**O(n^3).** Har start `l` aur har end `r` aazmao. Har pair ke liye ek 3rd loop `a[l]` se `a[r]` tak jodta hai. Lagbhag n^2/2 pairs hain, aur har jod `n` steps tak leta hai. Meena ke 10 dinon ke liye ye 220 additions hain.

**O(n^2).** 3rd loop kaam dohraata hai. `a[l..r]` ka jod `a[l..r-1]` ka jod plus `a[r]` hai. To `l` fix karo, `r` ko right le jaao, aur ek chalta jod rakho. Ab har pair 1 addition leta hai: 10 dinon ke liye 55. Pichhle chapter ka prefix array bhi har pair O(1) me deta hai, kul wahi O(n^2).

**O(n).** Kya hum zyaadatar pairs chhod sakte hain? Us best block ko dekho jo index `i` par **khatam** hota hai. Uske jod ko cur(i) kaho. Ye block ya to akela `a[i]` hai, ya `i - 1` par khatam hone wala block, `a[i]` jod kar. Aisa best block `i - 1` par khatam hone wala best block use karta hai. To:

**cur(i) = max(a[i], cur(i-1) + a[i])**

Jawab saare `i` me sabse bada cur(i) hai. Ye 1 pass hai, 10 dinon ke liye 10 steps. Yahi Kadane's algorithm hai.

Fark kitna bada hai? n = 10^5 lo. O(n^3) tareeke ko lagbhag 1.7 · 10^14 steps chahiye, jo dinon ka kaam hai. O(n^2) tareeke ko lagbhag 5 · 10^9 steps chahiye, jo 1-second limit ke liye bahut dheema hai. Kadane ko 10^5 steps chahiye, ek millisecond se bhi kam.

**Hal kiya udaharan 1** Meena ke 10 dinon par 3 tareeke chalata hai. Teeno 1000 rupees par sahmat hain, din 3 se 5 tak: 500 − 100 + 600.
