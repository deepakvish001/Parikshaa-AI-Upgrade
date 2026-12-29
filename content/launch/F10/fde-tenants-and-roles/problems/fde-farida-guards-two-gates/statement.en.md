**Repair `gates.js`** so that a person can work in several societies, each with its own role and register.

By day Farida is a guard at Tulip Heights, by night a supervisor at Lotus Park. Our gate book takes the first society of her list, so what she wrote at Lotus Park stands in Tulip's register.

The address now names the society, `/s/lotus/…`. The person's list says whether she works there, and as what.

| Request | Who | Answer |
|---|---|---|
| `GET /me` | anyone signed in | `{"person": "farida", "places": [{"society": "lotus", "role": "supervisor"}, …]}`, by society name |
| `GET /s/:society/visits` | works there | `200`, the visits of this society, oldest first |
| `POST /s/:society/visits` with `visitor`, `flat` | works there | `201` and the visit, in the register of this society |
| `DELETE /s/:society/visits/:id` | supervisor **there** | `204` |
| `GET /inside` | anyone signed in | `[{"society": "lotus", "inside": 2}, …]`: who is inside now, for each of her societies, by name |

- A society where the person does not work, or that does not exist: `404` and `{"error": "No such society"}`.
- A guard who deletes gets `403`, with an `error`.
- An id not in **this** society's register: `404` and `{"error": "No such visit"}`, even if she may delete it in another society.
- Requests for both societies can come at the same moment. None may depend on another.

`placesOf(id)` in `people.js` gives a person's list; it takes a moment.
