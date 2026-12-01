School library me darwaze ke paas ek computer kiosk hai. Ye ek baar me ek page dikhata hai aur browser ki tarah pages ki ek **history** rakhta hai. Kiosk page `home` par shuru hota hai. Is par teen commands chalti hain:

- `visit x`: page `x` kholo. Ye history me current page ke theek baad jaata hai aur current page ban jaata hai. Purane current page ke **aage** jo bhi page the, sab phenk diye jaate hain.
- `back k`: `k` pages peeche jao. Agar peeche `k` se kam pages hain, to jitna ho sake utna peeche jao, pehle page tak.
- `forward k`: `k` pages aage jao. Agar aage `k` se kam pages hain, to jitna ho sake utna aage jao, aakhri page tak.

Current page ke naam wala page kholna bhi nayi entry banata hai. Agar peeche (ya aage) kuch nahi hai, to kiosk wahin rehta hai.

**Har command ke baad screen par jo page hai uska naam print karo.**

History ko ek **doubly linked list** me rakho: har page ek node hai jiske paas peeche wale page ka link aur aage wale page ka link hai. Teen functions likho jo current node `cur` par kaam karte hain aur ab dikh raha page lautate hain: `visitPage(x)`, `goBack(k)` aur `goForward(k)` (Python aur C me: `visit_page`, `go_back`, `go_forward`). Tum asli nodes use kar sakte ho, ya ek array pool jahan ek index pointer ka kaam karta hai aur `-1` `nullptr` / `null` ka kaam karta hai.

> **Note:** Saare `k` ka jod zyada se zyada `10^6` hai, to ek-ek page chalna kaafi tez hai. Jaal sire hain: jab us taraf koi page na bache to ruk jao.
