**`leaving.js` me `DELETE /societies/:code` aur `GET /societies/:code/proof` likho**, taaki jaane wali society ka data delete ho, aur saboot mile.

Palm Court ne contract khatam kar diya, aur uska vakeel saboot maangta hai. Visits ke alawa photos hain, kahin aur bhi kaam karne wale guards, aur invoices jo kanoon hume rakhne ko kehta hai.

Body `{"confirm": "palm"}` hai. Is kram me:

1. Society band hoti hai: uska `state` ab `open` nahi, aur `/s/palm/visits` `404` deta hai.
2. Gino ki kya-kya hai: ye `found` hai, aur ye dobara kabhi nahi gina jaata.
3. Uske visits aur photos (`palm/…`) delete karo. Har insaan ke `places` se `palm` nikaalo; jiski koi jagah na bache, use delete karo. Invoices rehte hain, `contact` `null` karke.
4. Stores me **phir se dekho**: ye `left` hai. Teeno 0 hon tabhi saboot banta hai.

```json
{"society": "palm", "found": {"visits": 2, "photos": 3, "people": 2}, "left": {"visits": 0, "photos": 0, "people": 0},
 "kept": {"invoices": 2}, "doneOn": "2026-12-29", "backupsGoneOn": "2027-01-28"}
```

`people` unhe ginta hai jinki jagahon me ye society hai. `doneOn` `today()` hai; backups uske 30 din baad mit jaate hain.

| Case | Jawab |
|---|---|
| Sab mit gaya, abhi ya kisi pehli call me | `200` aur saboot, hamesha wahi |
| Koi store fail hua, ya kuch bacha hai | `502` aur `error`; society band rehti hai, aur wahi call baad me aage badhti hai |
| `confirm` code nahi hai | `400`, kuch nahi hota |
| Aisi society nahi hai | `404` |
| `GET …/proof`, saboot abhi nahi bana | `404` |

- Jo photo **hold par** hai aur rehti hai, uspar bhi `removePhoto` error nahi deta.
- Har error me `error` hota hai. Restart se kuch nahi badalta. Kisi aur society ka kuch na jaaye.
