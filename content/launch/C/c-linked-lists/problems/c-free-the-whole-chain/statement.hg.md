Ek bus company `r` routes rakhti hai. Har route `struct Stop` nodes ki linked list hai, aur routes aksar chhote kiye ya hataye jaate hain. Jo memory ab route ka hissa nahi, use wapas karna hai.

`struct Stop { int code; struct Stop *next; };`

**Do functions likho.** Dono baad mein route ka pehla node return karte hain.

- `add_stop(head, code)` naya stop end mein jodta hai. Node `make_stop(code)` se lo, jo likha hua hai.
- `keep_first(head, k)` sirf pehle `k` stops rakhta hai aur **baaki har node** `drop_stop(node)` ko deta hai, wo bhi likha hua hai. Route mein `k` ya usse kam stops hon to kuch nahi badalta. `keep_first(head, 0)` poora route hata kar `NULL` return karta hai.

`make_stop` aur `drop_stop` istemal ho rahe blocks ginte hain, aur program har request ke baad ye ginti print karta hai. Ant mein wo har route ke liye `keep_first(route, 0)` call karta hai, isliye aakhri ginti 0 honi chahiye.
