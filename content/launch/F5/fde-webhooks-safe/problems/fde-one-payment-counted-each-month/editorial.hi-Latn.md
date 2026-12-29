## Idea

Signature batata hai ki message **kisne** likha. Kab likha, ya kitni baar chalega, ye wo nahi batata. Save kiya hua message hamesha signed rehta hai. Isliye sender samay ko bhi signature ke andar rakhta hai, aur hum wahi lete hain jo abhi-abhi bheja gaya. December ka save kiya message paanch minute me bekaar ho jaata hai. Uspar naya samay koi nahi likh sakta, kyunki signature samay par bhi hai.

Paanch minute kyun, paanch second kyun nahi? Network kabhi dheema hota hai, aur do ghadiyan kabhi barabar nahi hoti. Isi wajah se hamari ghadi se thoda aage ka samay bhi theek hai.

## Ek-ek kadam

**1. Wahi sign karo jo wo karte hain.** Header ka text jaisa aaya, ek dot, raw body:

```js
createHmac("sha256", secret).update(`${time}.`).update(body)
```

Samay ko date banakar wapas text mat banao: `+05:30` aur `Z` ek hi pal ko alag akshar me likhte hain.

**2. Pehle signature, phir samay.** Usse pehle samay sirf wo hai jo kisi ajnabi ne likha.

**3. Sawaal sahi disha me poochho.** `Date.parse("soon")` `NaN` hai, aur `NaN` ke saath har comparison false hota hai. Isliye `if (age > FIVE_MINUTES) refuse` use **andar** aane deta hai. `if (!(age <= FIVE_MINUTES)) refuse` bahar rakhta hai.

**4. Bhejne ka samay, bharne ka nahi.** Raat bhar hamara server band raha to `paidAt` ghanton purana hoga, aur message phir bhi taaza aur sahi hai.

## Aam galtiyan

- Sirf beeta hua samay dekhna. Agle saal ke samay wala message poore saal chalta rahega.
- Pehle poore minute me round karna: 5 minute 59 second 5 ban jaate hain.

## Customer se kya kahein

"Wahi message baad me dobara nahi chalega. B-204 ke January aur February haath se theek karne honge; ye rahi un payments ki list jinki id do baar aayi."

## Poora solution

[[code-tabs]]
