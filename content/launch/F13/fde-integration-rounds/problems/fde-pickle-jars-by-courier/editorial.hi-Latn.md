## Idea

Aap do systems ke beech khade ho, aur dono me se har ek jawab dena bhool sakta hai, khud ko dohra sakta hai ya der se aa sakta hai. Poora ghanta do baaton par tika hai:

- **Error ka matlab na nahi hai.** Tooti line kuch nahi batati ki doosri taraf kya hua.
- **Events mat bhejo, do states barabar karo.** Jo hai aur jo shop jaanta hai, dono rakho. Kuch bhi bigde, agla sync fark dekh leta hai.

## Kadam-dar-kadam

**1. Translation.** Do chhote functions, har ek ko ek example se try karo. Paise aur grams me whole numbers se kaam karo: `Math.round(Number("449.50") * 100)`, aur aadhe kilo ke liye `Math.ceil(grams / 500) / 2`.

**2. Book karo, shak ho to dhoondho.** `place(order)` pehli call me bhi use hota hai aur sync me bhi. Booking pehle try ho chuki ho to ye search se shuru hota hai:

| Search | Hum kya karte hain |
|---|---|
| `200` | Booked, `awb` le lo |
| `404` | Pakka kuch nahi: book karo |
| aur kuch bhi | Waiting hi rehne do |

Teesri line hi log bhoolte hain. "Search fail" ko "nahi mila" maan lena barahvaan double parcel bhejta hai.

**3. Khabar apne time se.** Aane ka kram nahi, `at` gina jaata hai. `Date.parse(at)` compare karo: text ki tarah `04:50Z` `10:15+05:30` se chhota hai, jabki wo paanch minute baad ka hai. Anjaan code ko time aage nahi badhana chahiye, warna wo us achhi khabar ko rok dega jo abhi raaste me hai.

**4. Tab tak batao jab tak pata na chale.** `tell(order)` `state` ko `told` se compare karta hai aur `told` tabhi likhta hai jab shop ne `200` diya. Shop teen badlaav tak gayab tha to use abhi ke state ke saath ek hi call milti hai. Buyer purani khabar kabhi nahi padhta.

**5. Har order ki ek line.** Shop, courier aur sync ek hi pal me usi order ko chhoo sakte hain.

```js
const inTurn = (o, work) => (o.turn = o.turn.then(() => work(o)));
```

Shop ki doosri call order ko map me paati hai, apni baari ka wait karti hai, dekhti hai ki state ab `new` nahi, aur jawab deti hai. Har case ka alag lock nahi, sabke liye ek rule.

## Aam galtiyan

- Shop down hai isliye courier ko `500` dena. Phir courier wahi khabar baar-baar bhejta hai, aur ek din humein band kar deta hai.
- Booking ko `catch` ke saath loop me teen baar try karna. Jo courier book karke line tod deta hai, uske saath ye teen parcels hain.
- Call se pehle `told` likh dena.

## Ant me kya bolna hai

Maine jaan-boojh kar kya chhoda: restart par memory chali jaati hai, isliye pehle asli din se pehle orders file ya database me hone chahiye. Aur main courier se poochhunga ki kya `ref` unki taraf unique ho sakta hai; tab is code ka aadha hissa zaroori hi nahi rahega.

[[code-tabs]]
