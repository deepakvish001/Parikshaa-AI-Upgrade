**`public/ready.js` likho**, ek lobby screen ke liye jo ready gaadiyan dikhati hai, aur hamesha wahi kehti hai jo use pata hai.

Somvaar ko car workshops tak ki line band thi aur lobby screen khaali rahi. Front office ne ise "kuch ready nahi hai" samjha aur paanch owners ko ghar bhej diya, jabki unki gaadiyan khadi thin.

`GET /api/ready` ka jawab hai `{"cars": [{"car": "MH 09 BX 4410", "owner": "Shubhangi Mane", "bay": 3}]}`. Page aur server diye hue hain. Screen page khulne par poochhti hai, aur `Ask again` (`#again`) ke har click par dobara.

| State | `#state` me text | Table `#list` | `Ask again` |
|---|---|---|---|
| Abhi jawab nahi aaya | `Asking the workshops…` | chhupi | chhupa |
| Gaadiyan ready hain | `3 cars are ready.` ya `1 car is ready.` | har gaadi ki ek row, jawab ke kram me | dikhta hai |
| List khaali hai | `No car is ready yet.` | chhupi | dikhta hai |
| Fail hua | `We could not ask the workshops. A car may be ready all the same: please call them.` | chhupi | dikhta hai |

- **Fail** ka matlab: status 2xx nahi, line toot gayi, ya jawab JSON nahi hai. Error ke words kabhi mat dikhao.
- Dobara poochhte waqt purani list hat jaati hai, jab tak naya jawab na aaye.
- Ek row me teen cells: car, owner, bay. Naam bilkul waise dikhao jaise likhe gaye, unme koi bhi sign ho.

Koi state khud dekhni ho to `POST /line/hold`, `/line/down`, `/line/login`, `/line/cut` ya `/line/ok` bhejo; `server.js` batata hai ki har ek kya karta hai.
