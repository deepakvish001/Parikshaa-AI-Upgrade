**`CabService` class likho**, jo riders ko cab deti hai, har trip ko ant tak le jaati hai aur der se cancel karne par fee leti hai.

`MatchRule` interface diya hua hai: `score(distance, trips)` ek khaali cab ka number hai. **Sabse kam score wali cab ko trip milti hai**; barabar ho to jo pehle add hui. `distance` cab se pickup point tak `|x1 - x2| + |y1 - y2|` hai, `trips` matlab is cab ne kitni trips poori ki hain. Rules program ke hain.

- `CabService(rule)`: bina cab ki service.
- `addCab(cab, x, y)`: khaali cab jodta hai; naam pehle se ho to false.
- `request(rider, x, y, now)`: trip shuru karta hai aur uska number deta hai: 1, 2, 3, … Koi cab khaali na ho ya rider ki koi trip abhi khatam na hui ho to `0` deta hai, aur number kharch nahi hota.
- `arrive(trip)`: `coming` se `waiting`; cab ab pickup point par khadi hai.
- `start(trip)`: `waiting` se `riding`.
- `finish(trip, x, y)`: `riding` se `finished`. Cab `x y` par khadi hai aur khaali hai. Kiraya return hota hai: `40`, plus pickup point se har unit distance ke `12`, plus rider ki saari baaki fees, jo tab chuk jaati hain.
- `cancel(trip, now)`: rider cancel karta hai. `coming` mein fee `0` hai jab tak trip ko abhi wali cab mile `120` second se zyada na hue ho, uske baad `30`. `waiting` mein `50` hai. Trip `cancelled` hoti hai, cab khaali, aur fee return hoti hai aur rider par chadhti hai.
- `giveUp(trip, now)`: driver chhod deta hai, `coming` ya `waiting` mein. Uski cab khaali hoti hai, aur trip turant us sabse achhi khaali cab ko jaati hai jisne ise pehle na chhoda ho, aur phir `coming` hoti hai. Aisi cab na ho to trip bina fee ke `cancelled` hoti hai. Dono haal mein true deta hai.
- `show(trip)`: state aur wo cab jiske paas trip hai ya aakhri baar thi, jaise `coming c1`; anjaan trip ke liye `unknown`.
- `owes(rider)`: jo fees abhi baaki hain, anjaan rider ke liye `0`.

Kisi aur state mein, ya anjaan trip par, `arrive`, `start` aur `giveUp` false dete hain, `finish` aur `cancel` `-1`, aur kuch nahi badalta. Cab sirf `arrive` aur `finish` par hilti hai.

Program kai services saath saath chalata hai. Python mein methods ke naam `add_cab` aur `give_up` hain.
