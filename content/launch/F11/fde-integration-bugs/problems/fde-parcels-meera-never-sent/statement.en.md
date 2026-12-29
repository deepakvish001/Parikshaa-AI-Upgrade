> **From: Meera, Kolam Crafts, Chennai**
>
> This morning I opened my courier list and saw a parcel to Rohan in Nashik. I do not know any Rohan! It stands on my account, and I have paid ₹84 for it. Yesterday there were none of these, last week there were nine.
>
> And two parcels that I did send are not in my list. If I can see other people's addresses, who sees those of my buyers?

**Find out why and repair it.** Three gift shops use our program. Each has an account of its own with the courier; `shops.json` holds how it logs in.

| Request | Answer |
|---|---|
| `POST /shops/kolam/parcels` `{"to": "Lalitha, Madurai"}` | `201` and `{"parcel": "P-1", "to": "Lalitha, Madurai"}`, booked on **that shop's** account |
| `GET /shops/kolam/parcels` | `200` and the parcels of that account alone |

- The courier's login gives a token. After some calls the courier no longer accepts it and answers `401`. Then we log this shop in again, once, and repeat the call. The shop notices nothing.
- The courier counts logins and shuts accounts that log in too often. So a token is used as long as the courier accepts it, whatever the other shops are doing.
- The shops work at the same time, often in the same second.
- Unknown shop: `404` and `{"error": "No such shop"}`.

`courier.js` stands for the courier; `GET /courier/logins` shows how often each account has logged in. The server listens on `process.env.PORT`; package: `express`.
