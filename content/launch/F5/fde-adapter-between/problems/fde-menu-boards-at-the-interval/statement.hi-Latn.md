Ek cinema chain ke foyers me chalis boards food court ka menu dikhate hain. Har board kuch-kuch seconds me hamare adapter se poochhta hai, aur hum har baar billing se. Interval me itne sawaalon se billing gir jaata hai, aur saare boards kaale ho jaate hain. Menu din me shaayad do baar badalta hai. **`server.js` me `GET /outlets/:outlet/menu` ko aisi memory do jisme age ho.**

```json
{"outlet": "0417", "items": [{"name": "Tea", "paise": 3000}], "ageSeconds": 42, "old": false}
```

`ageSeconds` wo time hai jo billing se ye menu mile hue beeta, poore seconds me, neeche round kiya hua.

1. **60 seconds ya kam** ka menu memory se dikhta hai. Billing se nahi poochha jaata.
2. Aisa menu na ho to `GET {BILLING_URL}/menu/0417` se poochho. `200` aur list: use rakho aur dikhao, age 0 ke saath. `404`: hamara `404`, `{"error": "No such outlet"}`.
3. **Aur kuch bhi failure hai**: koi aur status, JSON nahi, tooti line. Tab pichla achha menu dikhao agar wo **30 minutes ya kam** purana hai, apni sachchi age aur `"old": true` ke saath. Warna `502` aur `{"error": "No menu just now"}`.
4. Failure ke baad is outlet ke liye billing ko **15 seconds** chhod do. Jab tak wo poore na hon, rule 3 ki tarah jawab do.
5. Kai boards **ek hi pal me** ek outlet ka menu maangein, to billing ko ek hi sawaal jaata hai, aur uska jawab saare boards ko milta hai.

Har outlet ka apna menu, apni age aur apna aaraam hai.

`stage.js` billing aur ghadi dono ka role nibhata hai. **Time uske `now()` se lo** (milliseconds), `Date` se nahi: checks ye ghadi `app.use(stage)` line ke zariye aage badhate hain, isliye wo line rehne do. Aaj billing kabhi late nahi hai.

Memory kaafi hai. Server `process.env.PORT` par sunta hai; aap `express` use kar sakte ho.
