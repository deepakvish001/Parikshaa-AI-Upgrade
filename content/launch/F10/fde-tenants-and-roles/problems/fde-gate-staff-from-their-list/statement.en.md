**Write `access` and `needs` in `access.js`**, which turn the groups of a customer's own directory into roles and permissions.

Two housing societies sign in with their own office directory, each with its own group names. Tulip Heights wants no second list of guards with us: who leaves the group must lose the gate book too.

`groups.json` maps groups to roles for each society. `may.json` says what a role may do. The routes in `server.js` already use both functions.

`access` reads `req.identity`, as the customer's sign-in sends it:

```json
{"person": "meena", "society": "tulip", "groups": ["TH Gate Staff", "Yoga Club"]}
```

- `groups` is a list. **With only one group many directories send plain text**; with none it may be missing.
- A group counts if its **whole** name is in the sheet of the person's **own** society. Ignore capitals, and spaces at its ends. Other groups mean nothing.
- Several groups give all their roles. Put `roles` and `may` into `req.access`, each sorted by name, nothing twice. `GET /me` for Meena answers:

```json
{"person": "meena", "society": "tulip", "roles": ["guard"], "may": ["visits:read", "visits:write"]}
```

- No group that counts, or a society without a sheet: `403` and `{"error": "Ask your society's office for a group"}` at every address.

`needs("visits:export")` gives a middleware. Without this permission the answer is `403` and `{"error": "Your role may not do this"}`.
