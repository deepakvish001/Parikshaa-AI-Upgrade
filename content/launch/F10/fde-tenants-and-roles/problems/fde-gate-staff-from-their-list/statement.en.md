Two societies sign in with their own office directory. It says who is in which group, and the groups have the names that their office once gave them. Tulip Heights does not want to keep a second list of guards with us: who leaves the group must lose the gate book too.

`groups.json` says, for each society, which group means which role. `may.json` says what a role may do. **Write `access` and `needs` in `access.js`.** The routes in `server.js` use them already.

`access` reads `req.identity`, as the customer's sign-in sends it:

```json
{"person": "meena", "society": "tulip", "groups": ["TH Gate Staff", "Yoga Club"]}
```

- `groups` is a list; **with only one group many directories send plain text** instead; with none it may be missing.
- A group counts if its **whole** name is in the sheet of the person's **own** society. Capitals, and spaces at its ends, make no difference. All other groups mean nothing to us.
- Several groups: the person has all their roles. Put `roles` and `may` into `req.access`, each sorted by name, nothing twice. `GET /me` for Meena answers:

```json
{"person": "meena", "society": "tulip", "roles": ["guard"], "may": ["visits:read", "visits:write"]}
```

- No group that counts, or a society without a sheet: `403` and `{"error": "Ask your society's office for a group"}` at every address.

`needs("visits:export")` gives a middleware. Without this permission the answer is `403` and `{"error": "Your role may not do this"}`.
