**`Station`, `Line` aur `Planner` classes likho**, taaki safar station se line aur line se station jaakar mile.

`Station(name)`: `name()`, aur `lines()`, yaani wo `Line` objects jo yahan rukti hain, usi kram mein jisme wo station par aayi.

`Line(name)`: `name()`, aur

- `addStation(station)` station ko line ke aakhir mein jodta hai. False return karta hai jab wo pehle se line par hai.
- `removeStation(station)` use hatata hai. False return karta hai jab wo line par nahi hai.
- `stations()`: `Station` objects, line ke kram mein.

`Station` aur `Line` ko hamesha ek hi baat kehni chahiye. Trains dono taraf chalti hain aur har jagah rukti hain, isliye ek station se uski lines ke har doosre station tak bina change ke pahunchte ho.

`Ticket` interface diya hua hai: `validOn(line)` batata hai ki line istemal kar sakte hain ya nahi. Program ka apna ticket hai, aur uske jawab calls ke beech badal sakte hain.

`Planner()`:

- `route(start, end, ticket)`: **sabse kam change** wale safar ke `Line` objects, kram mein. Aise kai safar hon to wo, jiski pehli line ka naam alphabetical mein sabse chhota hai, phir doosri line ka, aur aage bhi aise hi. List khaali hai jab `start` hi `end` ho ya koi safar na ho.
- `reach(start, changes, ticket)`: wo `Station` objects jahan zyada se zyada `changes` change mein pahunch sakte hain, naam ke alphabetical kram mein, `start` ke bina.

Ek hi `Planner` kai maps ke kaam aata hai. Do maps mein ek hi naam ke stations aur lines ho sakte hain; wo alag objects hain.

Python mein methods ke naam `add_station`, `remove_station` aur `valid_on` hain. Tum apne methods bhi jod sakte ho.
