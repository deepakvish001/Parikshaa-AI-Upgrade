## What we saw

A fresh server, two steps:

```
POST /shops/tohfa/parcels  {"to": "Rohan, Nashik"}   201 P-1
GET  /shops/kolam/parcels                            200 [{"parcel": "P-1", "to": "Rohan, Nashik"}]
GET  /courier/logins                                 {"tohfa-ghar": 1}
```

Kolam asked, and Kolam has **never logged in**. The courier has answered somebody else.

## What to ask next

The courier knows only the token of a call. So who was it that gave the token? In our client there is one line at the top:

```js
let token;
```

One variable for the whole program, and `token ??= await login(shop)` fills it with the first shop that comes. From then on every shop is that shop. When the token is used up, whoever comes next logs in and becomes "everybody".

That explains Meera's strange days. If her shop was the first after a restart, all looked right to her, and the other two were on her account. If another shop was the first, her parcels went there.

With one customer the program was right. It broke on the day when the second one signed up.

## The repair

A token belongs to a shop, so it is kept under the shop:

```js
const tokens = new Map();
…
if (!tokens.has(shop.id)) tokens.set(shop.id, await login(shop));
```

and `send` gets the token as an argument. The `401` renews only this shop's entry.

## Repairs that only look right

- **Log in before each call.** The lists are right. At the end of the month the courier shuts all three accounts.
- **One token and the name of its owner.** If another shop comes, log in anew. When two shops take turns, every call is a login.
- **`tokens.clear()` after a `401`.** One shop's token is used up, and all others must log in as well.
- **`now = shop.id` at the top of the module.** While Kolam waits for its login, Tohfa overwrites `now`. The fault is back, but only on busy days.

## What to tell the customer

Meera asked the right question, and she gets a plain answer: "Yes, addresses were mixed among three shops, since the day the second shop joined. Here is the list of all parcels that were on the wrong account. The courier will move them, and the ₹84 come back to you." All three shops hear it, not only the one that complained.

## How to see it sooner

Read a program for many customers once with this question: which variables live longer than a request, and whose are they? And let every test have **two** customers.

[[code-tabs]]
