**`gates.js` theek karo** taaki ek insaan kai societies me kaam kar sake, har ek me apne role aur register ke saath.

Din me Farida Tulip Heights par guard hai, raat me Lotus Park par supervisor. Hamari gate book uski list ki pehli society le leti hai, isliye Lotus Park par likha hua Tulip ke register me chala gaya.

Ab society address me hai, `/s/lotus/…`. Insaan ki list batati hai ki wo wahan kaam karta hai ya nahi, aur kis role me.

| Request | Kaun | Jawab |
|---|---|---|
| `GET /me` | koi bhi, sign in ke baad | `{"person": "farida", "places": [{"society": "lotus", "role": "supervisor"}, …]}`, society ke naam se sort |
| `GET /s/:society/visits` | jo wahan kaam kare | `200`, is society ke visits, purana pehle |
| `POST /s/:society/visits`, saath me `visitor`, `flat` | jo wahan kaam kare | `201` aur visit, isi society ke register me |
| `DELETE /s/:society/visits/:id` | **wahan** ka supervisor | `204` |
| `GET /inside` | koi bhi, sign in ke baad | `[{"society": "lotus", "inside": 2}, …]`: insaan ki har society me abhi kitne andar hain, naam se sort |

- Society jahan insaan kaam nahi karta, ya jo hai hi nahi: `404` aur `{"error": "No such society"}`.
- Guard delete kare to `403`, ek `error` ke saath.
- Jo id **is** society ke register me nahi hai: `404` aur `{"error": "No such visit"}`, chahe wo use kisi doosri society me delete kar sakti ho.
- Dono societies ki requests ek hi pal me aa sakti hain. Koi doosri par nirbhar na ho.

`people.js` ka `placesOf(id)` insaan ki list deta hai; isme thoda time lagta hai.
