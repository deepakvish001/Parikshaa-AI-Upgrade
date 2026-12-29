On Monday the lobby screen in Kolhapur was blank until noon. The two at the front office read it as "nothing is ready" and sent five owners home. Their cars had been washed and waiting since nine: only the line to the workshops was down.

`GET /api/ready` answers `{"cars": [{"car": "MH 09 BX 4410", "owner": "Shubhangi Mane", "bay": 3}]}`. The page and the server are given. **Write `public/ready.js`, so that the screen always says what it knows.** It asks when the page opens, and anew at each click on `Ask again` (`#again`).

| The state | Text in `#state` | Table `#list` | `Ask again` |
|---|---|---|---|
| No answer yet | `Asking the workshops…` | hidden | hidden |
| Cars are ready | `3 cars are ready.` or `1 car is ready.` | a row for each car, in the order of the answer | shown |
| The list is empty | `No car is ready yet.` | hidden | shown |
| It failed | `We could not ask the workshops. A car may be ready all the same: please call them.` | hidden | shown |

- **Failed** is: a status that is not 2xx, a line that breaks, an answer that is not JSON. The words of the error do not belong on the lobby screen.
- When it asks again, the old list goes away until the new answer is there.
- A row has three cells: car, owner, bay. Names stand as they were written, whatever signs they hold.

To see a state yourself, send `POST /line/hold`, `/line/down`, `/line/login`, `/line/cut` or `/line/ok`; `server.js` shows what each does.
