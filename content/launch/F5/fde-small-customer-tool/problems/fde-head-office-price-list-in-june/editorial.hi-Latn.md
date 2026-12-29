## Idea

Preview ek vaada hai: **jo dikh raha hai wahi hoga**. Table banana aasaan hissa hai. Mehnat us vaade ko click ke waqt nibhane me hai, jo kai minute baad aata hai, do baar aa sakta hai, aur kisi aur ke price badalne ke baad bhi aa sakta hai.

## Ek-ek kadam

**1. Plan server par rakho.** `POST /import` nikaalta hai ki kya badlega aur use ek id ke saath rakh leta hai. Confirm me sirf id aati hai. Agar wo sheet dobara padhta to naya plan banta, jo kisi ne dekha hi nahi.

**2. Chaar group.** New, changed, same, refused. Refused lines sabse zaroori hain: head office ko unka pata abhi chalta hai, kisi customer se nahi. Naam alag ho to wo bhi badlaav hai; table use dikhati hai, chahe dono price barabar hon.

**3. Yaad rakho kis se compare kiya tha.** Har baar likhne se prices ka naya version banta hai. Preview wo version rakhta hai jisse wo bana. Abhi wala alag ho, to table ka "price now" shayad ab sach nahi. Hum poora mana karte hain: aadha import samjhana, koi import na hone se mushkil hai.

**4. "Ho gaya" pehle, "purana" baad me.** Hamare apne import ne naya version banaya. Doosra click purana lagega aur Nandini ko `409` se dara dega, jabki sab theek hua. Isliye "kya ye import ho chuka?" ye sawaal pehle aata hai.

**5. Dekhna aur likhna ek hi kadam hai.** `writePrices` 50 ms leta hai. Is beech doosra confirm "import nahi hua" aur purana version paata. Promises ki chain har confirm ko tabhi shuru karti hai jab pichla khatam ho:

```js
const mine = last.then(work);
last = mine.catch(() => {});
```

Do alag previews ka maamla bhi isi se suljhta hai: pehla likha jaata hai, doosre ko naya version milta hai. Haath se kiya hua sudhaar bhi isi chain se jaata hai, warna wo import likhte waqt beech me ghus sakta tha.

## Aam galtiyan

- Rows page ke hidden fields se hokar jaati hain, aur jo wapas aaya us par bharosa kar liya jaata hai.
- `imported = true` likhne se pehle set kiya: likhna fail ho to page "Imported" kehta hai aur koi price nahi badla.
- Jo rows same hain wo bhi likh di jaati hain, aur log kehta hai ki aaj 400 prices badle.

## Customer se kya kahoge

"Click karne se pehle dono prices wale columns dekh lo. Dekhte waqt koi price badal de, to import ruk jaata hai aur bata deta hai."

## Poora solution

[[code-tabs]]
