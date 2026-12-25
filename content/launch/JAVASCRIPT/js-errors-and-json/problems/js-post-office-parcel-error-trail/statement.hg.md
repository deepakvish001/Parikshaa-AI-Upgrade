Ek parcel post office ke `k` counters se guzarta hai, ek ke andar ek: counter 1 use counter 2 ko deta hai, aur aise hi aage. Counter `d` par kuch hota hai: kaam ho jaata hai, route fail hota hai (`RouteError`, ye problem post office ko expected hai), ya program mein bug hota hai (`TypeError`).

**Do functions likho.**

`handOver(stage, run)` `run()` call karta hai aur uski value return karta hai. Agar `run()` `RouteError` ya pehle wale `handOver` ka banaya error throw kare, to ye `new Error(stage + " failed", { cause: thatError })` throw karta hai. `TypeError` ek bug hai: wo **bilkul wahi object** bankar upar jaana chahiye.

`causeChain(err)` strings ka array return karta hai: `err` ka `message`, phir uske `cause` ka, aur aise hi aage. Agar aakhri cause `Error` nahi hai par `undefined` bhi nahi, to ant mein `String(cause)` jodo. `0` ya `""` wala cause bhi gina jaata hai.

Program calls ko nest karta hai aur result print karta hai.
