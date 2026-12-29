## Idea

Failure ke sabse mehnge minute wo hote hain jab teen teams ek doosre ko phone karti hain. Health page tabhi kaam ka hai jab wo **taraf ka naam** bataye. Iske liye har system ko apna word milta hai, doosre se bilkul alag, aur aas-paas sab gir raha ho tab bhi page khada rehna chahiye.

## Ek-ek kadam

**1. Ek system ke liye ek function, jo kabhi throw nahi karta.** Fail hone ka har raasta ek word par khatam hota hai:

```js
const answer = await fetch(`${url}/ping`, { signal: AbortSignal.timeout(PING_MS) });
const body = await answer.json();
```

Signal `answer.json()` par bhi laagu hai, isliye jo jawab shuru hokar khatam hi nahi hota wo bhi late hai. Time khatam hone par error ka naam `TimeoutError` hota hai. Tooti line aur bina JSON ka page bhi `catch` me aate hain, doosre naamon se.

**2. Sirf status nahi, content bhi dekho.** System `200` dekar bhi `"ready": false` keh sakta hai. Uska web server chal raha hai, database nahi.

**3. Dono ek saath.** Yahan `Promise.all` theek hai kyunki `stateOf` reject nahi karta. Ek ke baad ek poochho to do late systems dugna time lenge, aur page khud late lagega.

**4. Do sawaal, do routes.** "Counter bech sakta hai kya?" ye `/health` hai. "Ye process atak gaya kya?" ye `/alive` hai. Agar watchman `/health` poochhta, to food court ki gadbad hamare theek-thaak adapter ko baar-baar restart karti, aur booking bhi ruk jaati.

## Aam galtiyan

- Seedhe `fetch` calls par `Promise.all`: pehla error doosri taraf ko chhupa deta hai.
- `"ok": false` ke saath `200`: monitoring tools sirf status dekhte hain.
- Jawab me `err.message` daalna. Usme andar ki machine ka naam ho sakta hai.

## Poora solution

[[code-tabs]]
