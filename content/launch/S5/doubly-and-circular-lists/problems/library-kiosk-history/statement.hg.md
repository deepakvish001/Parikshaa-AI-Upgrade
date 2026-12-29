`visit`, `back` aur `forward` wali kiosk ki page history rakho.

Shuru me page `home` hai.

- `visit x`: page `x` current page ke theek baad kholo; **aage** ke saare pages hat jaate hain.
- `back k`: `k` pages peeche jao, ya jitna ho sake.
- `forward k`: `k` pages aage jao, ya jitna ho sake.

Current page ke naam wala page kholne par bhi nayi entry banti hai.

**Har command ke baad screen ka page print karo.**

Pages ki **doubly linked list** rakho. Current node `cur` par `visitPage(x)`, `goBack(k)` aur `goForward(k)` likho (Python aur C me: `visit_page`, `go_back`, `go_forward`), jo dikh raha page lautaye. Asli nodes ya array pool dono chalte hain, `nullptr` / `null` ke liye `-1`.

> **Note:** Saare `k` ka jod zyada se zyada `10^6` hai, to ek-ek page chalna kaafi tez hai. Siron par ruko.
