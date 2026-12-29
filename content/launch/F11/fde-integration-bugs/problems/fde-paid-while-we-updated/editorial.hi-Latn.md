## Humne kya dekha

Shikayat me wo pal likha hai, to hum wahi pal banate hain: payment kholo, server restart karo, event bhejo.

```
POST /checkout          201  {"session": "0b6f…"}
        restart
POST /payments/events   404  {"error": "No such payment"}
```

Restart na ho to yahi teen lines `200` aur ek order par khatam hoti hain.

## Aage kya poochha

Restart wo sab le jaata hai jo sirf memory me rehta hai. Isliye hum galat line nahi dhoondte. Hum list banate hain: **ye program kya yaad rakhta hai, aur kahan?**

| Kya yaad hai | Kahan | Update ke baad |
|---|---|---|
| orders | file | wahin hain |
| kisne payment khola, aur kis cheez ka | `new Map()` | gaya: gyarah kharidaar |
| aakhri diya hua number | `let last = 500` | phir 500: doosra 501 |

Do shikayatein, ek wajah. Aur usi map me teesri cheez hai jiski shikayat abhi kisi ne nahi ki: **kaunse payments ho chuke hain**. Update ke baad page purana event dohraaye to use `404` milta hai.

## Repair

Dono ko apna-apna box milta hai, aur har badlaav turant likha jaata hai:

```js
const sessions = box("sessions-kept.json", []);
const last = box("last-number-kept.json", 500);
```

Number session me bhi jaata hai, taaki dohraaya hua event apna order dhoondh le.

## Repairs jo sirf sahi dikhti hain

- **List ka sabse bada number plus ek.** Doosra box nahi chahiye. Par Noor 502 wapas leti hai, hum update karte hain, aur agle kharidaar ko 502 mil jaata hai.
- **Paid hote hi session phenk do.** Saaf-suthra, aur phir page ka doosra event anjaan hai.
- **Session sirf checkout par likho.** Update ke baad paid session khula dikhta hai, aur doosra event doosra order bana deta hai.
- **Program band hote waqt sab save karo** (`SIGTERM`). Update me kaam aata hai. Bijli jaane par koi signal nahi aata.

Aur "hum raat ko hi update karenge" se chhed chhota hota hai. Usme jo kharidaar hain, paise unhone bhi diye hain.

## Customer se kya kahoge

"Gyarah kharidaaron ne do versions ke beech paise diye, aur hamari shop bhool chuki thi ki unhe kya chahiye tha. Payment page ke paas in gyarah ki list hai; hum aaj har ek ko likh rahe hain. Baad wale 501 ko naya number milega."

## Jaldi kaise dikhta

Apne sabse zaroori test ke beech me ek restart daalo, "khula" aur "paid" ke beech. Review me file ke upar har `new Map()` aur `let` par ruko aur poochho: kya ye kho sakta hai?

[[code-tabs]]
