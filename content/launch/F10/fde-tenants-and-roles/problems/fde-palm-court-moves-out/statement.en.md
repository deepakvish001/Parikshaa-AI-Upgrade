**Write `DELETE /societies/:code` and `GET /societies/:code/proof` in `leaving.js`**, to delete the data of a society that leaves, and prove it.

Palm Court has ended its contract, and its lawyer wants a proof. Besides visits there are photos, guards who work elsewhere too, and invoices that the law makes us keep.

The body is `{"confirm": "palm"}`. In this order:

1. The society is closed: its `state` is no longer `open`, and `/s/palm/visits` answers `404`.
2. Count what is there: this is `found`, and it is never counted again.
3. Delete its visits and its photos (`palm/…`). Take `palm` out of each person's `places`; delete who then has none. Invoices stay, with `contact` set to `null`.
4. **Look again** in the stores: this is `left`. Only when all three are 0 is there a proof.

```json
{"society": "palm", "found": {"visits": 2, "photos": 3, "people": 2}, "left": {"visits": 0, "photos": 0, "people": 0},
 "kept": {"invoices": 2}, "doneOn": "2026-12-29", "backupsGoneOn": "2027-01-28"}
```

`people` counts those who have the society among their places. `doneOn` is `today()`; backups are gone 30 days later.

| Case | Answer |
|---|---|
| All is gone, now or in an earlier call | `200` and the proof, always the same one |
| A store fails, or something is left | `502` and an `error`; the society stays closed, and the same call goes on later |
| `confirm` is not the code | `400`, nothing happens |
| No such society | `404` |
| `GET …/proof`, no proof yet | `404` |

- `removePhoto` gives no error even for a photo that is **on hold** and stays.
- All errors have an `error`. A restart changes nothing. No other society may lose anything.
