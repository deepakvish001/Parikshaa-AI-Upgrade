**The round:** 60 minutes, one page from the customer, one small server.

> Nirjhar makes water purifiers in Coimbatore. All customers write to one address. Four teams look into it: some mails are answered twice, some never. Give each mail to one person, tell the customer a number, and when they write again it must reach the same person.

The mail service sends us each mail with `POST /mails`, and **sends it again if our `200` gets lost**:

```json
{"id": "m-1", "from": "sunita@home.example", "subject": "Water on the floor", "text": "It is leaking.", "auto": false}
```

Given are `rules.json`, `teams.json`, and `sendMail({to, subject, text})` from `mailer.js`. Keeping tickets in memory is enough for this version. **Write the routes in `server.js`:**

| Route | Answer |
|---|---|
| `POST /mails` | `200` `{"ticket": "NW-1001"}`, numbers from 1001 on |
| `GET /tickets/:ticket` | `200` `{"ticket", "team", "person", "from", "subject", "open", "mails"}`; `mails` is the list of mail ids, `subject` that of the first |
| `GET /teams/:team` | `200` and the team's **open** tickets in that same form, oldest first |
| `POST /tickets/:ticket/close` | `200` and the ticket |

An unknown ticket or team gets `404`.

**What happens with a mail**

1. An `id` that came before: the same answer again, and nothing else happens.
2. `auto` is `true` (somebody's "I am on leave"): `{"ticket": null}`. No ticket and no mail, or two machines write to each other all night.
3. The subject has a number such as `[NW-1001]` (the first one counts) **and** the mail is from the same address as that ticket, in any case of letters: the mail joins the ticket. If it was closed, it is open again, with the same person.
4. Every other mail, also one with a stranger's or an unknown number, is a new ticket.

**A new ticket**

- The team is that of the first rule in `rules.json` one of whose words stands in the subject or the text: as a **whole word**, in any case. `bill` is not in `Billimoria`. If no rule fits: `front`.
- The person is the one of that team who has the fewest open tickets in all teams together. If equal, the first in `teams.json`.
- The customer gets one mail, with the subject `[NW-1001] Water on the floor`; its text is yours. A mail that joins a ticket gets none.

The server listens on `process.env.PORT`; you may use `express` and `zod`.
