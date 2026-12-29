**Pata lagao ki kuch gifts ka label kyun nahi nikalta, aur server theek karo**, taaki har paid aur packed gift ko theek ek label mile.

Friday ko packing table par Zoya ke chaar packed gifts ka label nahi nikla. Teen par "not paid" dikhta hai, jabki paise aa chuke hain. Chauthe par "not packed" dikhta hai; usne tap phir bheja, tab label aaya. Ek aur gift ke do label nikle.

Gift ki khabar do jagah se aati hai:

- `POST /payments/events` `{"type": "paid", "gift": 71, "by": "upi"}` `paidBy` me rakha jaata hai.
- `POST /table/events` `{"type": "packed", "gift": 71, "by": "Zoya"}` `packedBy` me rakha jaata hai.

Har ek ka jawab `200` aur `{"received": true}` hai. Anjaan gift: `404`.

**Rules**

1. Jise `200` mila wo gift me likha hai, events kisi bhi kram me aur kitne bhi paas-paas aayein.
2. Gift paid aur packed dono hote hi uska label **ek baar** print hota hai, event do baar aaye tab bhi. Label ka number `label` me rehta hai.
3. Printer fail ho: `503`. Wahi event baad me phir aata hai, aur phir sab pehle jaisa chalta hai.
4. `GET /gifts/71` `{"no", "to", "paidBy", "packedBy", "label"}` dikhata hai, jo nahi hua uske liye `null`.

Store gift ko poora padhta aur likhta hai, dono me thoda waqt lagta hai. Store aur printer ko mat badalna. Server ek hi chalta hai. `GET /printer/labels` dikhata hai ki kya print hua. Server `process.env.PORT` par sunta hai; package: `express`.
