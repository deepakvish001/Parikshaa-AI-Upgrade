**`Agent`, `Waiting` aur `Router` classes likho**, taaki har support ticket us pehle desk ko mile jo use le sakta hai, aur koi na le sake to waiting list mein jaaye.

`Ticket` diya hua hai, jiske fields `id`, `topic` aur `weight` hain, interface `Clock` jisme 0 se 23 tak ka `hour()` hai, aur interface `Desk`:

- `name()` desk ka naam return karta hai.
- `offer(ticket)`: desk ticket leta hai aur `true` return karta hai, ya `false` return karta hai aur jaisa tha waisa rehta hai.
- `finish(id)`: desk ke paas is id ka khula ticket ho to wo hat jaata hai aur jawab `true` hai. Warna `false`.

`Agent(name, topics, from, to, limit, clock)` ek `Desk` hai. Agent ticket tab leta hai jab teeno baatein sahi hon:

- uska topic `topics` mein hai;
- agent **offer ke waqt** kaam par hai: `from` baje se, `to` baje se pehle tak. `from` `to` se bada ho to shift aadhi raat ke paar jaati hai. Dono barabar hon to shift poore din ki hai;
- agent ke khule tickets aur is ticket ke weights ka jod `limit` se zyada nahi hai.

`load()` khule tickets ke weights ka jod return karta hai.

`Waiting(name)` aisa `Desk` hai jo har ticket leta hai. `ids()` uske khule tickets ki ids aane ke kram mein return karta hai.

`Router(waiting)`:

- `add(desk)` desk ko line ke aakhir mein rakhta hai, par hamesha `waiting` se pehle.
- `route(ticket)` ticket kram se desks ko offer karta hai jab tak koi le na le, aur sabse aakhir mein `waiting` ko. Jisne liya us desk ka naam return karta hai. Is id ka ticket kahin bhi abhi khula ho to kisi desk se nahi poochha jaata aur jawab `again` hai.
- `close(id)` khula ticket khatam karta hai. Jiske paas tha us desk ka naam return karta hai, ya `none`. Uske baad wahi id phir istemal ho sakti hai.
- `retry()` waiting tickets par chalta hai, sabse purana pehle, aur har ek ko line ke desks ko offer karta hai, pehle desk se shuru karke, jab tak koi le na le. Jo ticket le liya jaata hai wo waiting list se hat jaata hai; baaki apne kram mein rehte hain. Jo ids li gayin unhe usi kram mein return karta hai.

Program har agent ke liye topics ki ek hi list ko phir se bharta hai. Uska apna ek `Desk` bhi hai, `Robot`, jo har offer likh leta hai.
