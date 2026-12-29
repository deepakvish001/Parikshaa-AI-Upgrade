## Humne kya dekha

Ek kharidaar ek lamp ke paise deta hai:

```
POST /page/pay {"order": "G-71"}    {"delivered": true, "tries": 3}
GET  /courier/parcels               P-1 G-71,  P-2 G-71
GET  /orders/G-71                   "paid": true, "parcel": "P-2"
```

Sab sahi keh rahe hain: page ko teen baar poochhna pada, order paid hai, aur courier ne wahi kiya jo usse kaha gaya, do baar.

## Aage kya poochha

Dono ki ghadiyan saath rakho. Page 250 ms rukta hai. Hamara `200` courier ke jawab ke **baad** jaata hai, aur courier ab 300 ms leta hai. November me 80 leta tha, aur kisi ne dhyaan nahi diya ki page asal me courier ka intezaar kar raha hai.

Aur jab tak pehla event courier ke paas hai, doosra aa jaata hai, `parcel: null` dekhta hai, aur wo bhi book kar deta hai. Sirf teesre ko parcel mil jaata hai, aur uska `200` turant jaata hai.

## Repair

Page ek hi baat jaanna chahta hai: mil gaya? Payment likhte hi ye sach ho jaata hai. To: likho, jawab do, phir kaam karo.

```js
change(order.no, { paid: true });
res.json({ received: true });
sendParcel(order.no);
```

Lagta hai bas ek line khiski. Par page ki doosri aur teesri koshish, bina kisi ke soche, hamara safety net thi. `200` dekar humne wo net hata diya, aur teen baatein ab hamari hain:

- **Booking ke beech wahi event.** `underWay` yaad rakhta hai ki abhi kaunsa order courier ke paas hai.
- **Jawab ke baad ki error.** Ab koi route uska intezaar nahi kar raha. Koi na pakde to Node poora program band kar deta hai.
- **Beech me band hona.** Har start par hum wo dhoondhte hain jo `paid` hai aur jiska `parcel` nahi. Baaki kaam ki list orders me hi hai; alag queue nahi chahiye.

Ek gap bachta hai. Courier ne book kar diya aur hamare number likhne se pehle server gir gaya, to doosra parcel banega. Ise sirf courier band kar sakta hai, order number ko key maankar. Unse ye maango.

## Repairs jo sirf sahi dikhti hain

- **60 ms baad courier ko chhod do.** Page ko waqt par jawab milta. Par chhod dena cancel karna nahi hai: courier book kar deta hai, aur number hume kabhi nahi milta.
- **Jawab do, booking shuru karo, bas.** Shaant din ka har test paas. Agle update ke baad aise paid orders hain jin par koi kaam nahi kar raha.
- **Page se kaho zyada ruke.** Shaayad maan jaayein. Phir courier 600 ms lega.

## Customer se kya kahoge

"Payment page hamare courier ka intezaar kar raha tha, aur ye kisi ne socha nahi tha. Ab hum turant confirm karte hain. Address chalu rehne dijiye. Courier ke liye hamare paas 20 tareekh se do baar book hue parcels ki list hai, aur doosre wale cancel karwane hain."

## Jaldi kaise dikhta

Naapo ki aapka webhook jawab dene me kitna leta hai aur doosri taraf kitna waqt deti hai. Ek doosre ka aadha ho jaaye to kuch karne ka waqt hai. Aur koshishen gino: jo event doosri baar aata hai wo aapke liye ek message hai.

[[code-tabs]]
