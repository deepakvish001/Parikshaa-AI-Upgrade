Guards write in an incident book: a stuck lift, a broken lock, a quarrel. One install keeps the books of many societies. A guard of Tulip Heights changed the number at the end of the address from 3 to 4, and read about a quarrel in flat D-303 of Lotus Park.

**Repair the routes in `incidents.js`.** They do their work, but for anyone. `req.person.society` is the society of the person who asks.

| Request | Answer |
|---|---|
| `GET /incidents/:id` | `200` and the incident |
| `PATCH /incidents/:id` with `note` | `200` and the incident, or `409` if it is closed |
| `POST /incidents/:id/close` | `200` and the incident, or `409` if it is closed already |
| `POST /reports` with `{"incidents": [1, 5]}` | `201` and the report for the police station: `{"id": 1, "society": "tulip", "incidents": […]}`, with the whole incidents |
| `GET /reports/:id` | `200` and the report |

**What belongs to another society is answered exactly as something that does not exist**, and nothing is changed:

- an incident: `404` and `{"error": "No such incident"}`, whatever its state is;
- a report: `404` and `{"error": "No such report"}`;
- a new report that names even one such incident: `404` and `{"error": "No such incident"}`, and no report is made.

Nobody may learn from an answer that a number is in use next door. `book.js` keeps the incidents and the reports of all societies, and finds them by id alone; you cannot change it.
