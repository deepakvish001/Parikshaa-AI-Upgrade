**Pata lagao ki ek shop ke parcels doosri shop ke account par kyun chale jaate hain, aur server theek karo.**

Kolam Crafts ki Meera ko apni courier list me Rohan ka parcel dikhta hai. Usne wo kabhi nahi bheja, par paise diye. Jo do parcel usne bheje, wo list me nahi hain. Kisi din aisa ek bhi nahi hota, pichhle hafte nau baar hua.

Teen gift shops hamara program use karti hain. Har ek ka courier ke paas apna account hai; `shops.json` me hai ki wo login kaise karti hai.

| Request | Jawab |
|---|---|
| `POST /shops/kolam/parcels` `{"to": "Lalitha, Madurai"}` | `201` aur `{"parcel": "P-1", "to": "Lalitha, Madurai"}`, **usi shop ke** account par book |
| `GET /shops/kolam/parcels` | `200` aur sirf us account ke parcels |

**Rules**

1. Courier ka login ek token deta hai. Kuch calls ke baad courier use nahi maanta aur `401` deta hai. Tab hum is shop ka phir se login karte hain, ek baar, aur wahi call dohraate hain. Shop ko kuch pata nahi chalta.
2. Jo account zyada login kare, courier use band kar deta hai. Isliye token tab tak chalta hai jab tak courier use maane, doosri shops kuch bhi karein.
3. Shops ek hi samay par kaam karti hain, aksar ek hi second me.
4. Anjaan shop: `404` aur `{"error": "No such shop"}`.

`courier.js` courier ki jagah hai; `GET /courier/logins` dikhata hai ki har account ne kitni baar login kiya. Server `process.env.PORT` par sunta hai; package: `express`.
