Web shop aur courier ke beech ka server banao: orders courier tak jaate hain, unki khabar shop tak wapas aati hai. Tumhare paas 60 minute hain.

Ek achaar banane wala group aaj sab kuch do baar type karta hai. December me kuch orders do baar chale gaye, aur ek buyer ko jar milne ke ek hafte baad "on the way" dikha.

**Shop call karta hai** `POST /orders`, aur jab bhi hamara jawab nahi milta to dobara, ek hi pal me bhi:

```json
{"order": "GP-204", "name": "Kavitha Reddy", "phone": "9849012345", "pincode": "503001",
 "jars": [{"grams": 500, "count": 2}], "cash": "449.50"}
```

Har baar jawab `200` `{"order": "GP-204", "state": "booked", "awb": "C-901"}`. Dobara aayi call kuch book nahi karti: pehli ke khatam hone ka wait karti hai aur batati hai ki order kis haal me hai. `GET /orders/:order` yahi form deta hai, ya `404`.

**Courier**, `courier.js` ke `COURIER_URL` par:

| Call | Jawab |
|---|---|
| `POST /parcels` `{ref, name, phone, pincode, kg, collect}` | `201` `{"awb": "C-901"}`, ya `422`: wahan nahi jaata |
| `GET /parcels?ref=GP-204` | `200` `{"awb": "C-901"}`, ya `404`: aisa parcel nahi |

1. `ref` hamara order hai. `collect` cash hai, poore paise me (`44950`).
2. `kg` ek number hai: har jar ka wazan uske grams aur kaanch ke 150 aur; total **upar** agle aadhe kilo tak jaata hai (1,300 g matlab `1.5`).
3. `201` par state `booked`, `422` par `refused` aur `awb` `null`.
4. **Aur kuch bhi, ya tooti line, matlab: humein pata nahi.** Parcel ban chuka ho sakta hai, aur courier doosre parcel par dhyan nahi deta. Use dhoondho. Mil jaaye: `booked`. Na mile, ya dhoondhna bhi fail ho: `waiting`, `awb` `null`.

**Courier call karta hai** `POST /courier-news`, body `{"awb": "C-901", "code": "OFD", "at": "2027-01-18T10:15:00+05:30"}`. `codes.json` code ko state me badalta hai.

1. Hamesha `200`, sirf us `awb` par `404` jise hum nahi jaante.
2. Khabar der se aur do baar aati hai. State sirf wahi khabar badalti hai jiska `at` pichhli use hui khabar ke time ke **baad** ka hai. `at` kisi bhi time zone me likha ho sakta hai.
3. Jo code `codes.json` me nahi, wo kuch nahi badalta.

**Shop ko batao** `POST SHOP_URL/states` `{order, state}` se (`shop.js`), jab state wo na rahe jo shop jaanta hai, hamare jawab se ya us call se jise usne `200` ke saath liya. Courier ko jawab dene se pehle ek baar koshish karo. Shop down ho to bhi courier ko uska normal jawab milta hai.

**`POST /sync`** har kuch minute me call hota hai.

1. Pehle wo har `waiting` order suljhaata hai: phir dhoondho, aur **sirf** tab book karo jab courier ke paas pakka koi parcel nahi.
2. Phir shop ko wo sab batata hai jo use abhi nahi pata, sirf abhi ka state.
3. Jawab me wo hai jo ab bhi baaki hai: `{"waiting": [], "untold": ["GP-204"]}`, sabse purana order pehle.
4. Ek saath do sync na kuch do baar book karte hain, na do baar batate hain.

Memory kaafi hai. Errors ka form `{"error": "…"}` hai, words tumhare. Server `process.env.PORT` par sunta hai; `express` aur `zod` use kar sakte ho.
