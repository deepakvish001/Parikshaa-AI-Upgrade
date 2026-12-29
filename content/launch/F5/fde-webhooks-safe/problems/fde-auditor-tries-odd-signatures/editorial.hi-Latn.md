## Idea

Do text par `===` pehle alag akshar par ruk sakta hai. Jo bahut saare jawabon ka samay naape, wo secret ko ek-ek akshar karke pakad sakta hai. `timingSafeEqual` hamesha sab kuch dekhta hai. Par use **ek hi size** ke do buffer chahiye, aur ajnabi ka text kitna lamba ho, ye wahi tay karta hai. Chitthi ki teeno baatein yahin se aati hain.

Raasta ye hai: text mat milao, unke **hash** milao. SHA-256 kisi bhi text ke 32 bytes banata hai. Do ek jaise text ke hash ek jaise hote hain, aur ek hi hash wale do alag text koi nahi dhoondh sakta. To size hamesha baithta hai, aur hamari key ki lambai kahin nahi dikhti.

## Ek-ek kadam

**1. Jo gayab hai.** Jo header bheja hi nahi gaya wo `undefined` hai, aur `update(undefined)` throw karta hai. Isliye `sent` ek text hona chahiye.

**2. Jo hum set karna bhool gaye.** Naye server par `OFFICE_KEY` khaali ho, to khaali header uske barabar hoga aur office khula pada rahega. Jo secret set nahi hai, usse kuch nahi milta.

**3. Milao.**

```js
return timingSafeEqual(digest(sent), digest(right));
```

Kadam 1 aur 2 me pehle nikal jaane se ajnabi ko secret ke baare me kuch pata nahi chalta.

## Aam galtiyan

- `Buffer.from(sent, "hex")`: ye pehle non-hex akshar par chupchaap ruk jaata hai. Isliye aakhir ka `…zz` gir jaata hai aur signature sahi gina jaata hai, yahi baat 3 thi. Aur aam words wali key khaali buffer ban jaati hai, jo har doosre khaali buffer ke barabar hai.
- Text par `sent.length === right.length`: `é` ek akshar hai aur do bytes, to `timingSafeEqual` phir bhi throw karta hai.
- Sab par `try` aur `catch` lagana: crash chhup jaata hai, par function ab bhi pehle khatam hota hai.

## Customer se kya kahein

"Teeno baatein theek ho gayi hain, ek hi function me jise dono jaanch use karti hain. Apna paanch akshar wala signature dobara bhejiye: jawab ab `401` hai."

## Poora solution

[[code-tabs]]
