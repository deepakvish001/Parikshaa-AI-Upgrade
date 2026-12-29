## Humne kya dekha

Naya chalu kiya server, do kadam:

```
POST /shops/tohfa/parcels  {"to": "Rohan, Nashik"}   201 P-1
GET  /shops/kolam/parcels                            200 [{"parcel": "P-1", "to": "Rohan, Nashik"}]
GET  /courier/logins                                 {"tohfa-ghar": 1}
```

Poochha Kolam ne, aur Kolam ne **kabhi login kiya hi nahi**. Courier ne kisi aur ko jawab diya hai.

## Aage kya poochha

Courier sirf call ka token jaanta hai. To token kiska tha? Hamare client me sabse upar ek line hai:

```js
let token;
```

Poore program ke liye ek variable, aur `token ??= await login(shop)` use us shop se bhar deta hai jo pehle aayi. Uske baad har shop wahi shop hai. Token khatam hota hai to jo agla aata hai wo login karta hai aur "sab" ban jaata hai.

Isse Meera ke ajeeb din samajh aate hain. Restart ke baad uski shop pehle aayi to use sab sahi laga, aur baaki do uske account par the. Koi aur pehle aaya to Meera ke parcel wahan gaye.

Ek customer ke saath program sahi tha. Wo us din toota jis din doosra juda.

## Repair

Token shop ka hai, to use shop ke naam se rakho:

```js
const tokens = new Map();
…
if (!tokens.has(shop.id)) tokens.set(shop.id, await login(shop));
```

aur `send` ko token argument me milta hai. `401` sirf isi shop ka token naya karta hai.

## Repairs jo sirf sahi dikhti hain

- **Har call se pehle login.** Lists sahi hain. Mahine ke ant me courier teeno accounts band kar deta hai.
- **Ek token aur uske maalik ka naam.** Doosri shop aaye to naya login. Do shops baari-baari aayein to har call ek login hai.
- **`401` ke baad `tokens.clear()`.** Token ek shop ka khatam hua, login baaki sab ko bhi karna padta hai.
- **Module ke upar `now = shop.id`.** Kolam apne login ka intezaar kar rahi hai, tab tak Tohfa `now` badal deti hai. Galti wapas, par sirf busy dino me.

## Customer se kya kahoge

Meera ne sahi sawaal poochha, aur use seedha jawab milta hai: "Haan, jis din doosri shop judi us din se teen shops ke address mil gaye the. Ye un saare parcels ki list hai jo galat account par the. Courier unhe sahi jagah karega, aur ₹84 aapko wapas milenge." Ye teeno shops ko batana hai, sirf use nahi jisne shikayat ki.

## Jaldi kaise dikhta

Kai customers wale program ko ek baar is sawaal ke saath padho: kaunse variables ek request se zyada jeete hain, aur wo kiske hain? Aur har test me **do** customers rakho.

[[code-tabs]]
