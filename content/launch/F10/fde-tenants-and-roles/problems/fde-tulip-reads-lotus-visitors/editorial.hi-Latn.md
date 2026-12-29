## Idea

Ek table me kai customers hona aam baat hai; tab har customer ko **tenant** kehte hain. Ye tabhi tak safe hai jab tak table se poocha gaya har sawaal bataye ki kiski rows chahiye. Jo niyam paanch jagah yaad rakhna pade, wo chhathi jagah bhool jaata hai. Isliye niyam ko **ek darwaza** dete hain, aur saare routes usi se jaate hain.

## Ek-ek kadam

**1. Darwaza.**

```js
function mine(req, test = () => true) {
  return find((v) => v.society === req.person.society && test(v));
}
```

`test(v)` alag se call hota hai, isliye uske andar ka `||` andar hi rehta hai. Ek hi line me `society && name || vehicle` ka matlab `(society && name) || vehicle` hota hai: har society ka har vehicle mil jaata hai. Yahi galti SQL me `AND` aur `OR` ke saath hoti hai.

**2. List, search, flat, ginti.** Sab `find` ki jagah `mine` bulate hain. Ginti bhi zaroori hai: ek number bhi bata deta hai ki padosi ke yahan kitni bheed hai.

**3. Slip.** Agla number hai *is* society ke visits ki ginti plus ek. Sabke liye ek hi silsila hota to Lotus Park ki slip 2 se seedha 7 par jaati, aur office poochta ki baaki kahan hain.

**4. Naya visit.** `society` sign-in se aati hai, request se kabhi nahi. `...req.body` hata diya: usse koi `slip` ya `outAt` bhi khud likh sakta tha.

## Aam galtiyan

- **Sirf report wali search theek karna** aur flat ka route chhod dena: `A-101` har society me hai.
- **Society address se lena**, jaise `?society=lotus`. Phir ek andaaza hi kaafi hai.

## Customer ke yahan

Poore code me table ka naam dhoondho. Jo jagah is darwaze se nahi jaati, wo ek aisi shikayat hai jo abhi aayi nahi hai.

[[code-tabs]]
