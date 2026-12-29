At nine the admin of Tulip Heights sent the supervisor Ravi home and took his role away. At noon somebody downloaded the visitors' list with Ravi's phone. The phone had signed in at eight, and a pass is good for twelve hours.

**Repair `passes.js`, so that a change of role counts from the very next request.** The addresses stand in `server.js`; a pass is a signed JWT and comes as `Authorization: Bearer …`.

| Request | Answer |
|---|---|
| `POST /sign-in` with `person`, `pin` | `200` and `{"pass": "…"}`; wrong, or with the role `none`: `401` |
| `GET /me` | `{"person": "ravi", "society": "tulip", "role": "supervisor"}` |
| `PUT /people/:id/role` with `role`, for admins | `200` and `{"person": "ravi", "role": "guard"}` |

- **Another role** (`guard`, `supervisor`, `admin`): all passes of this person go on working, at once with the new role. Nobody has to sign in again.
- **The role `none`** means sent home: every pass that this person holds answers `401`, at each address and at once.
- **Taken back later:** the old passes stay dead, for who knows where that phone is now. After a new sign-in the new pass works.
- All this also holds after a restart of the server. Other people's passes notice nothing.
- An admin changes people of their own society; anyone else is `404` and `{"error": "No such person"}`. An admin's own role: `409` and an `error`, nothing changes. An unknown role: `400`.

`people.js` keeps the people in a file. `changePerson(id, fields)` also keeps fields that you add. You may use `jsonwebtoken`.
