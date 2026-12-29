Hamari gate book ek hi housing society, Tulip Heights, ke liye likhi gayi thi. Somvaar se ek hi install teen societies chalata hai, aur sabke visits ek hi table me hain. Kal Tulip ke secretary ne "Pawar" search kiya aur padh liya ki Lotus Park me kaun aaya tha.

**`visits.js` ke chaaron routes theek karo, taaki har society aise kaam kare jaise wo akeli ho.** `req.person.society` us guard ki society hai jo pooch raha hai.

| Request | Jawab |
|---|---|
| `GET /visits` | `200`, society ke visits, naya pehle |
| `GET /visits?q=pawar` | wahi, par sirf jahan visitor ke naam ya vehicle me ye text ho, chhote-bade akshar ka fark nahi |
| `GET /visits/inside` | `{"inside": 2}`: kitnon ka `outAt` abhi nahi hai |
| `GET /flats/A-101/visits` | is flat ke visits, naya pehle. A-101 har society me hai |
| `POST /visits` | `201` aur naya visit |

`POST /visits` me `visitor`, `flat` aur, agar ho, `vehicle` aata hai. Lotus Park ki guard Farida ke liye teesra visit ye hai:

```json
{"id": 7, "society": "lotus", "slip": 3, "visitor": "Asif Shaikh", "flat": "B-110", "vehicle": "", "outAt": null}
```

- `slip` kaagaz ki parchi ka number hai: 1, 2, 3… **har society me alag**. Koi visit kabhi delete nahi hota.
- `society` hamesha guard ki apni hoti hai. Request body me ya address me koi doosri likhe to uska koi asar nahi.

Data (`visits.json`), table (`register.js`) aur sign-in diye hue hain, unhe badal nahi sakte.
