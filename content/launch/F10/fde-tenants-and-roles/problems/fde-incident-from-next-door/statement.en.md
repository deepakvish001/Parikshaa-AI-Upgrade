**Repair the routes in `incidents.js`** so that a guard reaches only the incidents and reports of their own society.

One install keeps the books of many societies. A guard of Tulip Heights changed the 3 at the end of the address to 4, and read about a quarrel in flat D-303 of Lotus Park.

`req.person.society` is the society of who asks. The routes work, but for anyone:

| Request | Answer |
|---|---|
| `GET /incidents/:id` | `200` and the incident |
| `PATCH /incidents/:id` with `note` | `200` and the incident, or `409` if closed |
| `POST /incidents/:id/close` | `200` and the incident, or `409` if closed already |
| `POST /reports` with `{"incidents": [1, 5]}` | `201` and the report for the police station: `{"id": 1, "society": "tulip", "incidents": […]}`, with the whole incidents |
| `GET /reports/:id` | `200` and the report |

**What belongs to another society is answered exactly as something that does not exist**, and nothing is changed:

- an incident: `404` and `{"error": "No such incident"}`, whatever its state;
- a report: `404` and `{"error": "No such report"}`;
- a new report that names even one such incident: `404` and `{"error": "No such incident"}`, and no report is made.

No answer may show that another society uses a number. `book.js` keeps the incidents and reports of all societies and finds them by id alone; you cannot change it.
