Nau baje Tulip Heights ke admin ne supervisor Ravi ko ghar bhej diya aur uska role le liya. Dopahar me kisi ne Ravi ke phone se visitors ki list download kar li. Phone aath baje sign in hua tha, aur ek pass baarah ghante chalta hai.

**`passes.js` theek karo, taaki role ka badlaav bilkul agli request se lage.** Addresses `server.js` me hain; pass ek signed JWT hai aur `Authorization: Bearer …` me aata hai.

| Request | Jawab |
|---|---|
| `POST /sign-in`, saath me `person`, `pin` | `200` aur `{"pass": "…"}`; galat ho, ya role `none` ho: `401` |
| `GET /me` | `{"person": "ravi", "society": "tulip", "role": "supervisor"}` |
| `PUT /people/:id/role`, saath me `role`, admins ke liye | `200` aur `{"person": "ravi", "role": "guard"}` |

- **Doosra role** (`guard`, `supervisor`, `admin`): is insaan ke saare pass chalte rehte hain, turant naye role ke saath. Kisi ko phir se sign in nahi karna padta.
- **Role `none`** ka matlab ghar bhej diya: us insaan ka har pass `401` deta hai, har address par aur turant.
- **Baad me wapas liya:** purane pass band hi rehte hain, kyunki kaun jaane wo phone ab kahan hai. Naye sign-in ke baad naya pass chalta hai.
- Ye sab server ke restart ke baad bhi rehta hai. Baaki logon ke pass par koi asar nahi.
- Admin apni society ke logon ko badalta hai; koi aur ho to `404` aur `{"error": "No such person"}`. Admin ka apna role: `409` aur `error`, kuch nahi badalta. Anjaan role: `400`.

`people.js` logon ko file me rakhta hai. `changePerson(id, fields)` aapke jode hue naye fields bhi rakhta hai. Aap `jsonwebtoken` use kar sakte hain.
