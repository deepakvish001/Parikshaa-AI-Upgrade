**Write `public/ready.js`** for a lobby screen that lists the cars that are ready, and that always says what it knows.

On Monday the line to the car workshops was down and the screen stayed blank. The front office took it for "nothing is ready" and sent five owners home, though their cars were waiting.

`GET /api/ready` answers `{"cars": [{"car": "MH 09 BX 4410", "owner": "Shubhangi Mane", "bay": 3}]}`. The page and the server are given. The screen asks when the page opens, and again at each click on `Ask again` (`#again`).

| The state | Text in `#state` | Table `#list` | `Ask again` |
|---|---|---|---|
| No answer yet | `Asking the workshops…` | hidden | hidden |
| Cars are ready | `3 cars are ready.` or `1 car is ready.` | a row for each car, in the order of the answer | shown |
| The list is empty | `No car is ready yet.` | hidden | shown |
| It failed | `We could not ask the workshops. A car may be ready all the same: please call them.` | hidden | shown |

- **Failed** is: a status that is not 2xx, a line that breaks, or an answer that is not JSON. Never show the words of the error.
- When it asks again, the old list goes away until the new answer is there.
- A row has three cells: car, owner, bay. Show names exactly as written, whatever signs they hold.

To see a state yourself, send `POST /line/hold`, `/line/down`, `/line/login`, `/line/cut` or `/line/ok`; `server.js` shows what each does.
