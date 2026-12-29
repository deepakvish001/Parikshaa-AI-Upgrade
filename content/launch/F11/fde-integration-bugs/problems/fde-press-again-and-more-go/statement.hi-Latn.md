**Pata lagao ki ek baar dabaane par saare packed orders courier ko kyun nahi jaate, aur server theek karo.**

Devika har shaam **Hand over to the courier** dabaati hai. Aaj baarah gifts packed the. Page bola "7 handed over", phir doosri baar dabaane par "5 handed over". Shaant dino me ek baar kaafi hai; Rakhi se pehle aath baar dabaana pada. Error kisi ne nahi dekhi.

**Ek baar dabaana, `POST /evening`, puri shaam ka kaam kare**

1. Shop ke system me jo bhi order `packed` hai, courier ko diya jaata hai, **har ek ek hi baar**. Courier le le to order `sent` mark hota hai.
2. Kuch ko courier mana karta hai, kyunki wahan van nahi jaati. Aisa order `packed` hi rehta hai, aur baaki ka kaam chalta rehta hai.
3. Jawab hai `{"handed": 12, "left": []}`: kitne gaye, aur mana kiye hue orders ke numbers, kisi bhi kram me.
4. Beech me courier ki line toot jaaye to jawab `502` aur `{"error": "…"}` hai. Usse pehle jo liya gaya wo mark ho chuka hai, isliye agli baar sirf baaki jaate hain.
5. Koi packed order nahi: `200`, `handed` 0.

Shop ka system doosri company ka hai. Wo apni list 5 ke pages me dikhata hai, zyada se zyada 10, sabse purana pehle. Use aur courier ko `outside.js` chalata hai, unke rules wahin likhe hain; `GET /courier/day` dikhata hai ki courier ne kya liya aur kya mana kiya. Server `process.env.PORT` par sunta hai; package: `express`.
