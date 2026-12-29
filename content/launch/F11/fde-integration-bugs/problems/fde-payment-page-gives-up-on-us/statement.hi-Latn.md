> **Payment page ke support ki taraf se**
>
> 20 December se aapki shop hamare events ka jawab na pehli koshish me deti hai, na doosri me. Zyadatar teesri me liye jaate hain, aur uske baad hum chhod dete hain. Aise hi chala to Monday ko hum aapka address band kar denge.
>
> **Firdaus ne joda:** Par hamari list me to saare orders paid hain! Aur courier ka bill mazaak hai: lagbhag har gift ke do parcel. Unhone bataya ki New Year se pehle unke paas itna kaam hai ki sab kuch thoda zyada waqt leta hai.

**Pata lagao kyun, aur theek karo.** Teeno ke beech ke niyam:

- Kharidaar paise deta hai, aur page `POST /payments/events` `{"type": "paid", "order": "G-71"}` bhejta hai. Wo `200` ka **250 ms** intezaar karta hai, aur zyada se zyada teen baar bhejta hai.
- `200` aur `{"received": true}` ka matlab: payment likh liya gaya. Anjaan order: `404`.
- Paid order ke liye hum courier ke paas **ek** parcel book karte hain, event kitni bhi baar aaye, ek hi pal me do baar bhi. Courier 300 ms tak leta hai, aur har call par naya parcel book karta hai.
- Courier `503` de sakta hai. Tab hum turant phir poochhte hain, kul teen baar. Event tab bhi le liya gaya hai.
- Koi paid order bhoola nahi jaata. Jiska parcel abhi nahi hai, kyunki courier ne mana kiya ya hamara server band hua, uske liye server ke har baar chalu hone par phir koshish hoti hai.
- `GET /orders/G-71` order dikhata hai; courier ke number dene tak `parcel` `null` hai.

`outside.js` dono ka role nibhata hai. `POST /page/pay` `{"order": "G-71"}` se kharidaar paise deta hai, aur jawab batata hai ki page ke saath kya hua: `{"delivered": true, "tries": 1}`. `GET /courier/parcels` courier ki book dikhata hai, jab courier ke paas koi kaam na bacha ho. Server `process.env.PORT` par sunta hai; package: `express`.
