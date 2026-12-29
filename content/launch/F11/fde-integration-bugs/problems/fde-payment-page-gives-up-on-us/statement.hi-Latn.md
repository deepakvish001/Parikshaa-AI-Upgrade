**Pata lagao ki payment page ko waqt par jawab kyun nahi milta aur gifts ke do parcel kyun bante hain, aur server theek karo.**

Payment page kehta hai ki uske zyadatar events teesri koshish me liye jaate hain, aur wo jaldi hamara address band kar dega. Hamari list me ye saare orders paid hain. New Year se pehle courier slow hai, aur uske bill me lagbhag har gift ke do parcel hain.

**Teeno ke beech ke rules**

1. Kharidaar paise deta hai, aur page `POST /payments/events` `{"type": "paid", "order": "G-71"}` bhejta hai. Wo `200` ka **250 ms** intezaar karta hai, aur zyada se zyada teen baar bhejta hai.
2. `200` aur `{"received": true}` ka matlab: payment likh liya gaya. Anjaan order: `404`.
3. Paid order ka **ek** hi parcel book hota hai, event kitni bhi baar aaye, ek hi pal me do baar bhi. Courier 300 ms tak leta hai, aur har call par naya parcel book karta hai.
4. Courier `503` de sakta hai. Tab hum turant phir poochhte hain, kul teen baar. Event tab bhi liya hua maana jaata hai.
5. Koi paid order bhoola nahi jaata. Courier ke mana karne ya hamara server band hone se parcel na bana ho, to server ke har baar chalu hone par phir koshish hoti hai.
6. `GET /orders/G-71` order dikhata hai; courier ke number dene tak `parcel` `null` hai.

`outside.js` dono ka role nibhata hai. `POST /page/pay` `{"order": "G-71"}` ek payment karta hai aur page ka haal batata hai: `{"delivered": true, "tries": 1}`. `GET /courier/parcels` courier ki book dikhata hai, jab uska kaam khatam ho. Server `process.env.PORT` par sunta hai; package: `express`.
