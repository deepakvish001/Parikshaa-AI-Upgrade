> **Devika, shaam ki shift, ki taraf se**
>
> Saat baje main **Hand over to the courier** dabaati hoon. Shaant dino me sab theek rehta hai. Aaj baarah gifts packed the; page bola "7 handed over", aur paanch dabbe wahin khade the. Phir dabaya: "5 handed over". Tab sab chale gaye!
>
> Rakhi se pehle 250 the. Maine aath baar dabaya, aur ab tak nahi pata ki ek se zyada baar dabaana kyun padta hai. Error kisi ne nahi dekhi.

**Pata lagao kyun, aur theek karo.** Ek baar dabaana, `POST /evening`, puri shaam ka kaam kare:

- Shop ke system me jo bhi order `packed` hai, courier ko diya jaata hai, **har ek ek hi baar**. Courier le le to order `sent` mark hota hai.
- Kuch ko courier mana karta hai, kyunki wahan van nahi jaati. Aisa order `packed` hi rehta hai, aur baaki ka kaam chalta rehta hai.
- Jawab hai `{"handed": 12, "left": []}`: kitne gaye, aur mana kiye hue orders ke numbers, kisi bhi kram me.
- Beech me courier ki line toot jaaye to jawab `502` aur `{"error": "…"}` hai. Usse pehle jo liya gaya wo mark ho chuka hai, isliye agli baar sirf baaki jaate hain.
- Koi packed order nahi: `200`, `handed` 0.

Shop ka system doosri company ka hai aur apni list 5 ke pages me dikhata hai, zyada se zyada 10, sabse purana pehle. Use aur courier ko `outside.js` chalata hai, unke niyam wahin likhe hain; `GET /courier/day` dikhata hai ki courier ne kya liya aur kya mana kiya. Server `process.env.PORT` par sunta hai; package: `express`.
