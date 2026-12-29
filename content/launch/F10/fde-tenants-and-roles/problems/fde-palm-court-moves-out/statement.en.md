Palm Court has ended its contract. Its lawyer writes: "Delete all our data, and send us a proof." Deleting the visits is one line. But there are also photos, guards who work elsewhere too, and invoices that the law makes us keep.

**Write `DELETE /societies/:code` and `GET /societies/:code/proof` in `leaving.js`.** The call has the body `{"confirm": "palm"}`. In this order:

1. The society is closed: its `state` is no longer `open`, and `/s/palm/visits` answers `404`.
2. Count what is there: this is `found`, and it is never counted again.
3. Delete its visits and its photos (`palm/…`). Take `palm` out of each person's `places`; who then has no place is deleted. Invoices stay, with `contact` set to `null`.
4. **Look again** in the stores: this is `left`. Only when all three are 0 is there a proof.

```json
{"society": "palm", "found": {"visits": 2, "photos": 3, "people": 2}, "left": {"visits": 0, "photos": 0, "people": 0},
 "kept": {"invoices": 2}, "doneOn": "2026-12-29", "backupsGoneOn": "2027-01-28"}
```

`people` counts those who have the society among their places. Backups are gone 30 days after `doneOn`, which is `today()`.

| Case | Answer |
|---|---|
| All is gone, now or in an earlier call | `200` and the proof, always the same one |
| A store fails, or something is left | `502` and an `error`; the society stays closed, and the same call goes on later |
| `confirm` is not the code | `400`, nothing happens |
| No such society | `404` |
| `GET …/proof`, no proof yet | `404` |

`removePhoto` answers without an error even for a photo that is **on hold** and stays. All errors have an `error`. A restart changes nothing. No other society may lose anything.
