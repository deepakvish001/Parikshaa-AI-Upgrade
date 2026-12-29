Post office ke `k` nested counters (counter 1 parcel ko counter 2 ko deta hai, aur aise hi aage) se upar aate errors ke liye **do functions likho**.

`handOver(stage, run)` `run()` call karta hai aur uski value return karta hai. Agar `run()` `RouteError` (post office ko expected problem) ya pehle wale `handOver` ka banaya error throw kare, to ye `new Error(stage + " failed", { cause: thatError })` throw karta hai. `TypeError` ek bug hai: wo **bilkul wahi object** bankar upar jaana chahiye.

`causeChain(err)` strings ka array return karta hai: `err` ka `message`, phir uske `cause` ka, aur aise hi aage. Agar aakhri cause `Error` nahi hai par `undefined` bhi nahi, to ant mein `String(cause)` jodo. `0` ya `""` wala cause bhi gina jaata hai.

Program calls ko nest karta hai aur result print karta hai.
