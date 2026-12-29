> **Zoya, packing table, ki taraf se**
>
> Gift paid aur packed ho jaaye to uska label printer se khud nikal aata hai. Bahut achha lagta hai, zyadatar dino me. Friday ko chaar packed gifts ka label nahi nikla. Maine screen dekhi: teen "not paid", par payment page kehta hai wo paid hain. Chautha paid hai, aur screen kehti hai "not packed", jabki wo mere saamne khada hai!
>
> Ek aur gift ke do label nikle.
>
> Chauthe ke liye maine ek baar aur tap kiya, tab label aaya.

**Pata lagao kyun, aur theek karo.** Do log hume batate hain ki gift ka kya hua:

- `POST /payments/events` `{"type": "paid", "gift": 71, "by": "upi"}` `paidBy` me rakha jaata hai.
- `POST /table/events` `{"type": "packed", "gift": 71, "by": "Zoya"}` `packedBy` me rakha jaata hai.

Har ek ka jawab `200` aur `{"received": true}` hai; anjaan gift: `404`.

- Jise `200` mila wo gift me likha hai, events kisi bhi kram me aur kitne bhi paas-paas aayein.
- Gift jaise hi paid aur packed dono ho, uska label print hota hai: **ek baar**, event do baar aaye tab bhi. Label ka number `label` me rakha jaata hai.
- Printer fail ho: `503`. Bhejne wala wahi event baad me phir bhejta hai, aur phir sab pehle jaisa chalta hai.
- `GET /gifts/71` `{"no", "to", "paidBy", "packedBy", "label"}` dikhata hai, jo nahi hua uske liye `null`.

Store gift ko poora padhta aur poora likhta hai, aur dono me thoda waqt lagta hai. Store aur printer jaise hain waise rahenge; server ek hi chalta hai. `GET /printer/labels` dikhata hai ki kya print hua. Server `process.env.PORT` par sunta hai; package: `express`.
