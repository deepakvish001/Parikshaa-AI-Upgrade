Do societies apni office directory se sign in karti hain. Wo batati hai ki kaun kis group me hai, aur groups ke naam wahi hain jo unke office ne kabhi rakhe the. Tulip Heights guards ki doosri list hamare yahan nahi rakhna chahti: jo group se nikle, uske haath se gate book bhi jaani chahiye.

`groups.json` har society ke liye batata hai ki kaunsa group kaunsa role hai. `may.json` batata hai ki role kya kar sakta hai. **`access.js` me `access` aur `needs` likho.** `server.js` ke routes unhe pehle se use karte hain.

`access`, `req.identity` padhta hai, jaise customer ka sign-in use bhejta hai:

```json
{"person": "meena", "society": "tulip", "groups": ["TH Gate Staff", "Yoga Club"]}
```

- `groups` ek list hai; **group ek hi ho to kai directories seedha text bhejti hain**; ek bhi na ho to field gayab ho sakta hai.
- Group tab gina jaata hai jab uska **poora** naam insaan ki **apni** society ki sheet me ho. Chhote-bade akshar aur dono sire ke space se fark nahi padta. Baaki groups ka hamare liye koi matlab nahi.
- Kai groups: insaan ke paas un sabke roles hain. `roles` aur `may` ko `req.access` me rakho, naam se sort karke, kuch bhi do baar nahi. Meena ke liye `GET /me` ka jawab:

```json
{"person": "meena", "society": "tulip", "roles": ["guard"], "may": ["visits:read", "visits:write"]}
```

- Ek bhi group nahi gina gaya, ya society ki sheet hi nahi hai: har address par `403` aur `{"error": "Ask your society's office for a group"}`.

`needs("visits:export")` ek middleware deta hai. Ye permission na ho to jawab `403` aur `{"error": "Your role may not do this"}` hai.
