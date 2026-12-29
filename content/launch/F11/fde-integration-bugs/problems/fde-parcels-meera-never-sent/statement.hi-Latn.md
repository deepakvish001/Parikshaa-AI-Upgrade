> **Meera, Kolam Crafts, Chennai, ki taraf se**
>
> Aaj subah maine apni courier list kholi aur usme Nashik ke Rohan ka parcel dikha. Main kisi Rohan ko nahi jaanti! Wo mere account par hai, aur maine uske ₹84 diye hain. Kal aisa ek bhi nahi tha, pichhle hafte nau the.
>
> Aur jo do parcel maine sach me bheje, wo meri list me nahi hain. Agar mujhe doosron ke address dikh rahe hain, to mere kharidaaron ke kise dikh rahe hain?

**Pata lagao kyun, aur theek karo.** Teen gift shops hamara program use karti hain. Har ek ka courier ke paas apna account hai; `shops.json` me hai ki wo login kaise karti hai.

| Request | Jawab |
|---|---|
| `POST /shops/kolam/parcels` `{"to": "Lalitha, Madurai"}` | `201` aur `{"parcel": "P-1", "to": "Lalitha, Madurai"}`, **usi shop ke** account par book |
| `GET /shops/kolam/parcels` | `200` aur sirf us account ke parcels |

- Courier ka login ek token deta hai. Kuch calls ke baad courier use nahi maanta aur `401` deta hai. Tab hum is shop ka phir se login karte hain, ek baar, aur wahi call dohraate hain. Shop ko kuch pata nahi chalta.
- Courier logins ginta hai aur jo account zyada login kare use band kar deta hai. Isliye token tab tak chalta hai jab tak courier use maane, doosri shops kuch bhi kar rahi hon.
- Shops ek hi samay par kaam karti hain, aksar ek hi second me.
- Anjaan shop: `404` aur `{"error": "No such shop"}`.

`courier.js` courier ki jagah hai; `GET /courier/logins` dikhata hai ki har account ne kitni baar login kiya. Server `process.env.PORT` par sunta hai; package: `express`.
