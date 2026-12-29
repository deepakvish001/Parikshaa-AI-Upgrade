An agency sends the same people to several societies. By day Farida is a guard at Tulip Heights, by night a supervisor at Lotus Park. Our gate book thinks that a person has one society and takes the first of her list. What she wrote at Lotus Park last night stands in Tulip's register.

**Repair `gates.js`.** From now on the address says which society is meant, `/s/lotus/…`, and her list says whether she works there and as what.

| Request | Who | Answer |
|---|---|---|
| `GET /me` | anyone signed in | `{"person": "farida", "places": [{"society": "lotus", "role": "supervisor"}, …]}`, by society name |
| `GET /s/:society/visits` | works there | `200`, the visits of this society, oldest first |
| `POST /s/:society/visits` with `visitor`, `flat` | works there | `201` and the visit, in the register of this society |
| `DELETE /s/:society/visits/:id` | supervisor **there** | `204` |
| `GET /inside` | anyone signed in | `[{"society": "lotus", "inside": 2}, …]`: who is inside now, for each of the person's societies, by name |

- A society where the person does not work is answered like one that does not exist: `404` and `{"error": "No such society"}`.
- A guard who deletes gets `403`, with an `error`.
- An id that is not in **this** society's register: `404` and `{"error": "No such visit"}`, even if the visit stands in another society where she may delete.
- She has both societies open, on the phone and on the gate's tablet, and both send at the same moment. No request may depend on another.

`placesOf(id)` in `people.js` gives a person's list; it takes a moment.
