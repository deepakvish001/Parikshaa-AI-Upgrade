## Idea

Support ko kabhi-kabhi dekhna padta hai; ise mana nahi kar sakte. Badal ye sakte hain ki ye haq **hamesha** na ho. Look-in ek chhoti chaabi hai: ek insaan, ek society aur ek reason ke liye bani, aur apne aap band ho jaati hai. Aur customer khud padh sakta hai ki use kisne use kiya, humse pooche bina.

## Ek-ek kadam

**1. Kiska register khula hai, ye ek jagah tay hota hai.** `/visits` se pehle ka middleware `req.society` set karta hai. Phir teeno routes support ke baare me kuch nahi jaante, aur agle mahine juda chautha route bhi bacha rehta hai.

**2. Chaabi se teen sawaal.** Is id ki chaabi hai? *Isi* insaan ne kholi? Abhi chalti hai?

```js
const lookIn = lookIns.find((one) => one.id === id && one.by === req.person.id);
if (!lookIn || now() >= lookIn.until) { /* 403 */ }
```

Ids 1, 2, 3 hain; `one.by` na ho to support room ka koi bhi apne saathi ki chaabi use karta hai, aur record me galat naam aata hai.

**3. Ant ek time hai, timer nahi.** Har request compare karti hai. Timer restart par kho jaata. Pehle khatam karna bas `until` ko aage laata hai, aur `Math.min` purana ant bachaata hai.

**4. Sirf padhna.** Society ka register police ke liye record hai. Koi row theek karni ho to unka admin karta hai.

**5. Record.** Wo jawab jaane se pehle likha jaata hai, isliye bina line ke koi dekh nahi sakta. Admin apni society ke look-ins dekhta hai; doosri societies ke tickets se uska koi lena-dena nahi.

## Aam galtiyan

- **`support` role jo sab kuch kar sake**, "sirf emergency ke liye". Jis din wo chori hua, saari societies khuli hain.
- **Reason hamari apni log file me likhna.** Customer use kabhi nahi dekhta.

## Customer ke yahan

Contract se pehle unki committee ko ye page dikhao: "Humne jab bhi dekha, wo sab yahan hai, reason ke saath." Isse kisi bhi kaagaz se zyada sawaal khatam hote hain.

[[code-tabs]]
