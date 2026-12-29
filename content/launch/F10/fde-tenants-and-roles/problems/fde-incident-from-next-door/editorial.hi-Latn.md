## Idea

Id koi raaz nahi hai: jiske paas 3 hai wo 4 bhi try karega. Isliye har "id se dhoondho" ke baad poochna hai ki ye kiska hai. Aur jawab ko bhi chup rehna hai. Padosi ke number par `403` ya `409` batata hai ki "ye number hai"; 1 se 5,000 tak loop chalakar koi poore sheher ke incidents gin sakta hai. **Mera nahi, aur hai hi nahi: dono ek jaise dikhein.**

## Ek-ek kadam

**1. Dono tarah ke record ke liye ek hi sawaal.**

```js
const ifMine = (req, record) => (record?.society === req.person.society ? record : undefined);
```

Jo record nahi hai aur jo padosi ka hai, dono `undefined` ban jaate hain. Isliye neeche wali `404` ki line unme fark kar hi nahi sakti.

**2. Baaki har niyam se pehle.** Band hai ya nahi, ye sirf apne record ke baare me poocha jaata hai. Ulte kram me padosi ka band incident `409` deta hai.

**3. Body me aayi ids.** `POST /reports` ek list laata hai. Har id usi function se guzarti hai, aur ye sab `addReport` se pehle hota hai: mana ki gayi report peeche kuch nahi chhodti.

**4. Jo usse bana.** Report me incidents ka text hai, isliye use bhi wahi pehra chahiye.

## Aam galtiyan

- **Sirf `GET` theek karna**, kyunki shikayat padhne ki thi. Band karna aur badalna usse bura hai.
- **Doosron ki ids chupchaap hata dena.** Guard samajhta hai ki paanch incidents police ko gaye, jabki gaye teen.

## Customer ke yahan

Aise bolo: "Humne har address par aapke padosi ke number daale, aur har jagah jawab aisa aaya jaise wo number hai hi nahi." Ye test aap rakh sakte ho aur har release par chala sakte ho.

[[code-tabs]]
