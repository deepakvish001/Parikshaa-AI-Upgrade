> **Nalini, accounts, ki taraf se**
>
> Monday se jo bhi UPI se paise deta hai wo hamari list me "unpaid" hi rehta hai. Paisa bank me hai! Card wale theek hain. Maine 61 orders haath se mark kiye hain.
>
> Maine payment page ko likha. Unka support: "Monday ko hamara naya UPI wala hissa live hua. Humne har payment paanch baar bheja, aur aapki shop ne har baar `401` diya. Secret nahi badla, aur sign karne ka tareeka bhi nahi badla." Unhone ye bhi bheja ki wo kya bhejte hain:
>
> `{"type": "paid", "order": 1, "amount": 499.00, "by": "upi"}`

**Pata lagao kyun, aur theek karo.** Hamari shop ke niyam:

- `POST /payments/events` payment page ke events leta hai. Header `X-Page-Signature` body ka HMAC SHA-256 hai, **theek waisi body ka jaisi bheji gayi**, hamare secret ke saath, chhote hex letters me.
- Mil gaya: `200` aur `{"received": true}`; order me `paid` (amount) aur `by` aa jaate hain.
- Nahi mila, ya header hai hi nahi: `401` aur `{"error": "Not signed by the payment page"}`, aur kuch nahi badalta. Order anjaan hai: `404`.
- Page apna JSON jaise chahe likhe, doosre signs, doosre fields aur Hindi notes ke saath.
- `POST /orders` `{"gift": "Silk stole", "price": 899}` ka jawab `201` aur order hai, `GET /orders/3` use dikhata hai.

Aazmaane ke liye: `POST /page/send` `{"text": "…"}` ke saath payment page ban jaata hai. Wo text ko sign karta hai (doosre `secret` se, agar do), use jaisa hai waisa hamari shop ko bhejta hai, aur hamara jawab dikhata hai. Server `process.env.PORT` par sunta hai; package: `express`.
