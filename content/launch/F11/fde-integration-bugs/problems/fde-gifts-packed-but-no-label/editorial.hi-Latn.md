## Humne kya dekha

Events ek ke baad ek: sab sahi, ek label. Phir dono ek hi `Promise.all` me:

```
POST /payments/events  200      POST /table/events  200
GET /gifts/72    {"paidBy": null, "packedBy": "Rafiq", "label": null}
```

Do baar `200`, aur do me se ek baat gayab. Paid gift ke liye packing ek saath do baar bhejo, to do label nikalte hain. Zoya ki dono shikayatein, jab chaaho tab.

## Aage kya poochha

Log me kuch nahi, koi error nahi. To likho ki har event kya karta hai, saath-saath:

| waqt | paid | packed |
|---|---|---|
| 0 ms | gift padhta hai: abhi kuch nahi | gift padhta hai: abhi kuch nahi |
| 20 ms | `paidBy` lagata hai, likhta hai | `packedBy` lagata hai, likhta hai |
| 40 ms | gift paid hai | gift packed hai, **aur paid nahi** |

Har ek **poora** gift wapas likhta hai, jaisa wo 0 ms par tha, bas apni baat jodkar. Baad wala pehle wale ko mita deta hai. Aur dono baatein kisi ne nahi dekhi, isliye print koi nahi karta.

`await` wo jagah hai jahan doosri request andar aa sakti hai. `read` aur `write` ke beech aisi teen tak jagah hain.

## Repair

Ek gift ke liye padhne aur likhne ke beech ek hi event ho sakta hai. Baaki apni baari ka intezaar karte hain:

```js
const before = lastWork.get(key) ?? Promise.resolve();
const mine = before.then(work, work);
lastWork.set(key, mine);
```

Har gift ki apni queue hai, isliye 71 ko 72 ka intezaar nahi. `work, work` zaroori hai: agla tab bhi aata hai jab pichla theek raha, aur tab bhi jab wo **fail hua**.

Print karna bhi queue ke andar hai. Isliye label ek hi hai.

## Repairs jo sirf sahi dikhti hain

- **Likhne se theek pehle phir padho.** Gap chhota hota hai, aur dono phir bhi usme se nikal jaate hain.
- **Har bhejne wale ki apni queue.** Do payments ek doosre ka intezaar karte hain. Payment aur packing, jinse pareshani hai, nahi karte.
- **`before.then(work)`.** Jis din kaagaz khatam hota hai, us gift ki queue tooti reh jaati hai: baad ka har event printer ki purani error ke saath fail hota hai.
- **"Is gift par koi kaam kar raha hai", to event chhod do.** `200` mila to bhejne wala maan leta hai, aur phir kabhi nahi aata.

## Aur do servers ho to?

Ye queue ek program ki memory me rehti hai. Do copies chalne lagein to niyam store me jaana chahiye: poore gift ki jagah ek hi field likho, ya tabhi likho "jab mere padhne ke baad kisi ne badla na ho".

## Customer se kya kahoge

"Dono messages aaye the, aur ek ne doosre ke upar likh diya. Aisa tabhi hota tha jab dono palak jhapakte hi saath aa jaayein. Humne apne gifts payment page ki list se mila liye hain, aur chaaron ke label print ho gaye hain."

## Jaldi kaise dikhta

Jis record ko do systems badal sakte hain, uske liye ek test likho: dono ek saath, phir dekho ki dono baatein wahan hain ya nahi.

[[code-tabs]]
