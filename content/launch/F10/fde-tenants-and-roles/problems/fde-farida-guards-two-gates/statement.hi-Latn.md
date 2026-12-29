Ek agency wahi log kai societies me bhejti hai. Din me Farida Tulip Heights par guard hai, raat me Lotus Park par supervisor. Hamari gate book maanti hai ki ek insaan ki ek hi society hoti hai, aur uski list ki pehli wali le leti hai. Kal raat Lotus Park par usne jo likha, wo Tulip ke register me hai.

**`gates.js` theek karo.** Ab se address batata hai ki kaunsi society, `/s/lotus/…`, aur uski list batati hai ki wo wahan kaam karti hai ya nahi, aur kis role me.

| Request | Kaun | Jawab |
|---|---|---|
| `GET /me` | koi bhi, sign in ke baad | `{"person": "farida", "places": [{"society": "lotus", "role": "supervisor"}, …]}`, society ke naam se sort |
| `GET /s/:society/visits` | jo wahan kaam kare | `200`, is society ke visits, purana pehle |
| `POST /s/:society/visits`, saath me `visitor`, `flat` | jo wahan kaam kare | `201` aur visit, isi society ke register me |
| `DELETE /s/:society/visits/:id` | **wahan** ka supervisor | `204` |
| `GET /inside` | koi bhi, sign in ke baad | `[{"society": "lotus", "inside": 2}, …]`: insaan ki har society me abhi kitne andar hain, naam se sort |

- Jis society me insaan kaam nahi karta, uska jawab waisa hi hai jaise wo society hai hi nahi: `404` aur `{"error": "No such society"}`.
- Guard delete kare to `403`, ek `error` ke saath.
- Jo id **is** society ke register me nahi hai: `404` aur `{"error": "No such visit"}`, chahe wo visit kisi doosri society me ho jahan wo delete kar sakti hai.
- Uske phone aur gate ke tablet par dono societies khuli hain, aur dono ek hi pal me request bhejte hain. Koi request doosri par nirbhar na ho.

`people.js` ka `placesOf(id)` insaan ki list deta hai; isme thoda time lagta hai.
