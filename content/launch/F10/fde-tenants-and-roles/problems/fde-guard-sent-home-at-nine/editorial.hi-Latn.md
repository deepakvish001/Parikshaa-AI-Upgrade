## Idea

Signed pass ye saabit karta hai ki use **humne likha**, ye nahi ki wo ab bhi sach hai. Insaan ki id baarah ghante me nahi badalti; role agle minute me badal sakta hai. Isliye pass me sirf wo rakho jo tikta hai, aur jo badal sakta hai wo har request par poocho.

## Ek-ek kadam

**1. Role store se aata hai.** `who` pass verify karta hai, insaan ko dekhta hai aur *use* `req.person` par rakhta hai. `only(...)` pehle jaisa hi chalta hai, bas ab aaj ke role ke saath. Har request par id se ek baar dekhna sasta hai; khuli gate book nahi.

**2. Round.** Ravi ko January me wapas liya, aur uska role phir theek hai. Tab wo phone bhi chalta jo December me kho gaya tha. Isliye har insaan ka ek `round` hai, aur har pass batata hai ki wo kis round me diya gaya:

```js
if (!person || person.role === "none" || pass.round !== (person.round ?? 0)) { /* 401 */ }
```

Ek number se insaan ke saare pass ek saath band, aur unki koi list nahi rakhni padti.

**3. Sirf ghar bhejne se round badhta hai.** Meena shift ke beech supervisor banti hai. Use gate par sign-in page lekar khada nahi rehna chahiye.

**4. Insaan ke saath rakha.** Variable me hota to restart ke baad round phir 0 hota, aur har band pass zinda.

## Aam galtiyan

- **Chhote pass.** Baarah ghante ki jagah pandrah minute se chhed bas chhota hota hai, aur guards din bhar sign in karte rehte hain.
- **Time compare karna**, "ghar bhejne se pehle diya gaya". JWT poore seconds me ginta hai: usi second me sign in karne wala galat taraf chala jaata hai.
- **Insaan ko ek minute yaad rakhna**, taaki dekhna na pade. Wo ek minute visitors ki list ke saath hai.

## Customer ke yahan

Wo poochenge: "Kitni jaldi bahar hoga?" Aap keh sakte ho "agle tap par", aur dikha sakte ho: do phone, ek badlaav, ek tap.

[[code-tabs]]
