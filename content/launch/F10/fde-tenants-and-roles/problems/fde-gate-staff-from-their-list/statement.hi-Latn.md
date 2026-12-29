**`access.js` me `access` aur `needs` likho**, jo customer ki apni directory ke groups ko roles aur permissions me badlein.

Do housing societies apni office directory se sign in karti hain, apne-apne group naamon ke saath. Tulip Heights guards ki doosri list hamare yahan nahi chahti: jo group se nikle, uske haath se gate book bhi jaaye.

`groups.json` har society ke groups ko roles se jodta hai. `may.json` batata hai ki role kya kar sakta hai. `server.js` ke routes dono functions pehle se use karte hain.

`access`, `req.identity` padhta hai, jaise customer ka sign-in use bhejta hai:

```json
{"person": "meena", "society": "tulip", "groups": ["TH Gate Staff", "Yoga Club"]}
```

- `groups` ek list hai. **Group ek hi ho to kai directories seedha text bhejti hain**; koi na ho to field gayab ho sakta hai.
- Group tab gina jaata hai jab uska **poora** naam insaan ki **apni** society ki sheet me ho. Chhote-bade akshar aur dono sire ke space se fark nahi padta. Baaki groups chhod do.
- Kai groups se un sabke roles milte hain. `roles` aur `may` ko `req.access` me rakho, naam se sort karke, kuch bhi do baar nahi. Meena ke liye `GET /me` ka jawab:

```json
{"person": "meena", "society": "tulip", "roles": ["guard"], "may": ["visits:read", "visits:write"]}
```

- Koi group nahi gina gaya, ya society ki sheet nahi hai: har address par `403` aur `{"error": "Ask your society's office for a group"}`.

`needs("visits:export")` ek middleware deta hai. Ye permission na ho to jawab `403` aur `{"error": "Your role may not do this"}` hai.
