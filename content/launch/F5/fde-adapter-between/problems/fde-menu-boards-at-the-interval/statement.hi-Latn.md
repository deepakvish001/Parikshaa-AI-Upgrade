Har outlet ka menu memory me rakho, taaki billing se kam poochhna pade aur uske fail hone par bhi menu ho. **`server.js` me `GET /outlets/:outlet/menu` badlo.**

Ek cinema chain ke chalis boards har kuch seconds me humse food court ka menu maangte hain, aur hum har baar billing se. Interval me billing gir jaata hai aur saare boards kaale ho jaate hain.

```json
{"outlet": "0417", "items": [{"name": "Tea", "paise": 3000}], "ageSeconds": 42, "old": false}
```

`ageSeconds`: billing se ye menu mile kitne poore seconds hue, neeche round karke.

1. **60 seconds ya kam** ka menu memory se dikhao. Billing se mat poochho.
2. Aisa menu na ho to `GET {BILLING_URL}/menu/0417` se poochho. `200` aur list: use rakho aur dikhao, age 0 ke saath. `404`: hamara `404`, `{"error": "No such outlet"}`.
3. **Aur kuch bhi failure hai**: koi aur status, JSON nahi, tooti line. Tab pichla achha menu dikhao agar wo **30 minutes ya kam** purana hai, apni sachchi age aur `"old": true` ke saath. Warna `502` aur `{"error": "No menu just now"}`.
4. Failure ke baad **15 seconds** tak billing se is outlet ke baare me mat poochho. Tab tak rule 3 ki tarah jawab do.
5. Kai boards **ek hi pal me** ek outlet ka menu maangein, to billing se ek hi baar poochho aur wahi jawab sabko do.

Har outlet ka apna menu, apni age aur apna aaraam hai.

`stage.js` billing aur ghadi dono ka role nibhata hai. **Time uske `now()` se lo** (milliseconds), `Date` se nahi, aur `app.use(stage)` line rehne do: checks usi se ghadi badhate hain. Aaj billing kabhi late nahi hai.

Memory kaafi hai. Server `process.env.PORT` par sunta hai; tum `express` use kar sakte ho.
