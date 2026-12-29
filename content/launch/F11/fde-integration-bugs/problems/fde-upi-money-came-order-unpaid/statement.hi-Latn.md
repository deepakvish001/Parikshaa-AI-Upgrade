**Pata lagao ki UPI se paid orders "unpaid" kyun rehte hain, aur server theek karo.**

Ye Monday se ho raha hai, jab payment page ka naya UPI wala hissa live hua. Paisa bank me hai, aur card payments theek hain. Page kehta hai ki hamari shop har baar `401` deti hai, aur na secret badla na sign karne ka tareeka. Wo ye bhejta hai:

`{"type": "paid", "order": 1, "amount": 499.00, "by": "upi"}`

**Hamari shop ke rules**

1. `POST /payments/events` payment page ke events leta hai. Header `X-Page-Signature` body ka HMAC SHA-256 hai, **theek waisi body ka jaisi bheji gayi**, hamare secret ke saath, chhote hex letters me.
2. Mil gaya: `200` aur `{"received": true}`; order me `paid` (amount) aur `by` aa jaate hain.
3. Nahi mila, ya header hai hi nahi: `401` aur `{"error": "Not signed by the payment page"}`, aur kuch nahi badalta. Order anjaan hai: `404`.
4. Page apna JSON jaise chahe likhe, doosre signs, doosre fields aur Hindi notes ke saath.
5. `POST /orders` `{"gift": "Silk stole", "price": 899}` ka jawab `201` aur order hai, `GET /orders/3` use dikhata hai.

Try karne ke liye `POST /page/send`, body `{"text": "…"}`, payment page ban jaata hai. Wo text ko sign karta hai (doosre `secret` se, agar do), use jaisa hai waisa hamari shop ko bhejta hai, aur hamara jawab dikhata hai. Server `process.env.PORT` par sunta hai; package: `express`.
