**`passes.js` theek karo taaki role ka badlaav bilkul agli request se lage.**

Nau baje Tulip Heights ke admin ne supervisor Ravi ka role hataya aur use ghar bhej diya. Dopahar me kisi ne Ravi ke phone se visitors ki list download kar li: uska pass aath baje ka tha, aur baarah ghante chalta hai.

Addresses `server.js` me hain. Pass ek signed JWT hai aur `Authorization: Bearer …` me aata hai.

| Request | Jawab |
|---|---|
| `POST /sign-in`, saath me `person`, `pin` | `200` aur `{"pass": "…"}`; galat ho, ya role `none` ho: `401` |
| `GET /me` | `{"person": "ravi", "society": "tulip", "role": "supervisor"}` |
| `PUT /people/:id/role`, saath me `role`, admins ke liye | `200` aur `{"person": "ravi", "role": "guard"}` |

1. **Doosra role** (`guard`, `supervisor`, `admin`): is insaan ke saare pass chalte rehte hain, turant naye role ke saath. Kisi ko phir se sign in nahi karna padta.
2. **Role `none`** ka matlab ghar bhej diya: us insaan ka har pass `401` deta hai, har address par aur turant.
3. **Baad me wapas liya:** purane pass band hi rehte hain. Naye sign-in ke baad naya pass chalta hai.
4. Ye sab server ke restart ke baad bhi rehta hai. Baaki logon ke pass par koi asar nahi.
5. Admin sirf apni society ke logon ko badalta hai; koi aur ho to `404` aur `{"error": "No such person"}`. Admin ka apna role: `409` aur `error`, kuch nahi badalta. Anjaan role: `400`.

`people.js` logon ko file me rakhta hai. `changePerson(id, fields)` tumhare jode hue naye fields bhi rakhta hai. Tum `jsonwebtoken` use kar sakte ho.
