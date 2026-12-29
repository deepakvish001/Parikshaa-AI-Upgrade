Ratlam ka cinema kuch tickets ke saath snack voucher deta hai. Food court par Sunita use scan karti hai, aur pichle hafte uski screen par sirf `RC 17` aaya. Usne socha scanner kharaab hai aur snack de diya. Billing **hamesha status `200`** deta hai; kaam hua ya nahi, ye andar uske `RC` me likha hota hai. **`server.js` ko aise badlo ki uske errors hamare errors ban jaayein.**

`POST /vouchers/TK-5001/redeem` `POST {BILLING_URL}/redeem` par `{"V": "TK-5001"}` bhejta hai, jaise abhi. Phir:

| Billing ka `RC` | Status | Hamara jawab |
|---|---|---|
| `"00"`, `AMT` paise me | `200` | `{"voucher": "TK-5001", "paise": 15000}` |
| `"17"`: pehle use ho chuka | `409` | `{"error": "This voucher is used already"}` |
| `"21"`: anjaan | `404` | `{"error": "No such voucher"}` |
| `"90"`: bahut busy, `WAIT` me seconds | `503` | `{"error": "Billing is busy"}` aur header `Retry-After` me wahi seconds |
| aur kuch bhi | `502` | `{"error": "Billing has a problem", "ref": "…"}` |

- **Aur kuch bhi** matlab har doosra `RC`, aisa jawab jo JSON nahi, `200` ke alawa koi status chahe andar kuch bhi likha ho, aur tooti line. `"40"` bhi yahin aata hai: billing *hamara* terminal nahi pehchaanta, aur Sunita iska kuch nahi kar sakti.
- `ref` ek text hai jo aap har aise failure ke liye naya banate ho. Log me ek line likho jisme ye `ref` ho, aur billing ne `RC` aur `MSG` bheje hon to wo bhi. Isse help desk case dhoondh paata hai.
- **Billing ka `MSG` kabhi jawab me nahi jaata.** Usme kisi visitor ka mobile number ho sakta hai.
- Ek kharaab jawab se server rukna nahi chahiye.

Server `process.env.PORT` par sunta hai; aap `express` use kar sakte ho.
