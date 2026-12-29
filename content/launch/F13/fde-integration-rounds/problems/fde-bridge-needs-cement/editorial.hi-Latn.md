## Idea

Approval flow me ek khatra sabko dikhta hai (galat insaan haan keh de) aur do baad me dikhte hain: haan jo **kisi aur amount** ke liye thi, aur order jo **do baar** chala gaya. Kam se kam cheezein store karo aur baaki nikaalo, to code chhota rehta hai.

## Kadam-dar-kadam

**1. Baari nikaali jaati hai, store nahi hoti.**

```js
const turnOf = (r) => (r.state === "waiting" ? stepsFor(r.rupees)[r.yes.length] : null);
```

Amount se steps milte hain, haan ki ginti se jagah. Amount badle to bas `r.yes = []` karna hai, baari apne aap sahi ho jaati hai.

**2. Logon ka ek rule, do jagah use.** Role hai, khud ne nahi maanga, abhi tak haan nahi kaha. Agar `/waiting` ki apni copy hoti, to Farid ko list me request dikhti aur phir `403` milta.

**3. Pehle state, phir slow call.** JavaScript `await` tak ek waqt me ek hi code chalata hai. Isliye kram ye hai:

```js
r.state = "approved";       // the second click now gets 409
await order(r);
```

State office ke jawab ke baad likhoge to dono click jaanch paar kar lenge, aur steel do baar aayega.

**4. `/send` me bhi wahi khatra hai,** aur yahan call se pehle state badalta nahi. Isliye `order` note kar leta hai ki ye request raaste me hai, aur us beech ki doosri call kuch nahi karti.

**5. Band office ka matlab fail approval nahi.** Log haan keh chuke hain, wo sach rehta hai. Request `approved` rehti hai, sabko dikhti hai, aur baad me ek click use bhej deta hai. Yahan `500` dene se director ko dobara haan kehna padta.

## Aam galtiyan

- `rupees < 50000`. "50,000 tak" me 50,000 bhi hai; brief me saaf na ho to customer se poochho.
- Role dekhna aur insaan ko bhool jaana. Farid manager bhi hai aur accounts bhi. 62,000 ke cement ke liye wo akela kaafi ho jaata.
- Amount 40,000 se 4,00,000 ho jaaye aur purane haan bane rahein. Ye is dhande ki sabse purani chaal hai.

## Ant me kya bolna hai

Agar office order le le par uska jawab kho jaaye? Tab humein pata nahi. Automatic doosri koshish banane se pehle main office se poochhunga ki kya wo hamare request number se order dhoondh sakta hai.

[[code-tabs]]
