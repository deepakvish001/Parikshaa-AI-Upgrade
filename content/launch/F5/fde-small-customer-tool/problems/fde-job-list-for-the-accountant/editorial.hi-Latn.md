## Idea

CSV file ke do reader hote hain. Pehla use cells me kaatta hai, aur **quotes** uske liye hain. Doosra spreadsheet program hai, jo har cell ko dekhta hai aur formula jaisi shuruaat wale ko calculate kar deta hai. `'` uske liye hai. Ye do alag kadam hain, aur unka kram maayne rakhta hai.

## Ek-ek kadam

**1. Pehle `'`, phir quotes.** `'` text ka hissa hai, isliye wo quotes ke andar hona chahiye:

```js
const textCell = (text) => quote(/^[=+\-@\t]/.test(text) ? `'${text}` : text);
```

Ulta karne par `'"- wiper…"` banta hai: cell ab `'` se shuru hota hai, uske quotes gine nahi jaate, aur comma use do me kaat deta hai.

**2. Cell kisne likha?** Faisla isi sawaal se hota hai. Naam, phone aur workshop ke words doosre logon se aaye. Amount hum ek whole number se nikaalte hain: wo formula ho hi nahi sakta. `-450.50` ke aage `'` laga to refund text ban jaayega, aur mahine ka total bina kisi error ke zyada aayega.

**3. Quotes ke andar ke quotes** do baar likhe jaate hain: `Tyre 15" x 2, balancing` ban jaata hai `"Tyre 15"" x 2, balancing"`. Quotes ke andar ka line break cell ka hissa hai.

**4. File ka pehla sign.** `\uFEFF` dikhta nahi. Iske bina bahut se spreadsheet program file ko purani encoding ki samajhte hain, aur isi se JC-2201 ka Hindi naam ajeeb signs ban gaya.

**5. File wahi ho jo link kehta hai.** `Download Indore` me har city ho, to wo ek galat number hai jo kabhi na kabhi pay ho jaayega.

## Aam galtiyan

- `cell.replace('"', '""')` sirf pehla quote double karta hai.
- Sirf comma dekha jaata hai: work me line break ho to row do me kat jaati hai.
- `+91 98260 11742` jaise phone bhool jaate hain; program `+` ko jod samajhta hai.

## Customer se kya kahoge

"Naam waise hi dikhenge jaise likhe gaye the. Phone number ke aage chhota `'` dikhe to wo aapki sheet ko use calculate karne se rokta hai. Amounts asli numbers hain, aap unhe jod sakte hain."

Kaam par quotes koi library likh deti hai. `'` shayad hi koi apne aap lagati hai, isliye bharosa karne se pehle poochho.

## Poora solution

[[code-tabs]]
