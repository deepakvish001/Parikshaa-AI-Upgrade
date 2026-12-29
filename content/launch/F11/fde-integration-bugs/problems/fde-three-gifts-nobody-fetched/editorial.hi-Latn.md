## Humne kya dekha

Din ke teeno orders book kiye. Teen baar `200`, teen baar `booked`. Phir `GET /orders`:

```
G-1041  booked  VAN-1
G-1042  booked  null
G-1043  booked  null
```

Booked parcel, bina slip ke. Yaani server ko pata hai ki kuch gayab hai, aur wo kisi ko batata nahi.

## Aage kya poochha

Courier ne asal me kya kaha? Leh ke liye: `422 {"error": "No van goes to 194101"}`. G-1043 par line toot gayi. Do failures, aur dono ek chhote function me kho jaate hain:

- `catch { return {}; }` tooti line ko khaali object bana deta hai. Error gayi, uski wajah bhi gayi.
- `fetch` tabhi throw karta hai jab **koi jawab hi na aaye**. `422` ya `500` uske liye jawab hai, isliye code JSON padhta hai, usme `slip` nahi milta, aur aage badh jaata hai.

Uske baad `slip = null` aaram se baith jaata hai, aur order har haal me `booked` hai.

## Repair

Teen ant, teen raaste. Poochhne wala function batata hai ki kaunsa tha:

```js
if (answer.status === 201) return { slip: (await answer.json()).slip };
if (answer.status === 422) return { refused: (await answer.json()).error };
throw new Error(`the courier answered ${answer.status}`);
```

Book karne wala function order ko **sirf** slip milne par badalta hai. Error wo bhi pakadta hai, par uske saath kuch karta hai: hamare liye log me ek line, Rafiq ke liye `502`. Pakadna galti nahi thi; chup rehna galti thi.

## Repairs jo sirf sahi dikhti hain

- **Sirf `catch` hata do.** Tooti line ab dikhti hai. Leh ab bhi hara hai, kyunki wahan koi error throw hoti hi nahi.
- **Sabke liye ek hi sentence.** "The courier did not answer" padhkar Rafiq us sheher ke liye baar-baar dabayega jahan van jaati hi nahi.
- **Pehle `booked` likho, phir poochho.** Poochhna fail hua to order booked hi rehta hai, aur agli baar kisi se poochha nahi jaata.

## Customer se kya kahoge

"Teen bookings fail hui thi aur hamare page ne unhe ho gaya bata diya. Ab wo slip number milne par hi hara hota hai. Ye teeno aapki list me phir se packed hain: do abhi book ho sakte hain, Leh ke liye doosra courier chahiye."

## Jaldi kaise dikhta

Data me aise jode dhoondo jo ho hi nahi sakte: bina slip ka `booked` ek query hai, jo roz shaam chal sakti hai. Aur naye project me har `catch` ko ek sawaal ke saath padho: iska pata kise chalta hai?

[[code-tabs]]
