Ek crane rental company ka Dubai yard apne handover spreadsheet mein rakhta hai. Tumne export maanga, aur "handed over" wala column aisa dikhta hai: `45292`, `45292.75`, `2026-03-04`, `not yet`. Yard manager kehta hai: "Maine to har jagah date hi likhi thi!"

Spreadsheet date ko dinon ki ginti ki tarah rakhti hai. Manager ne tumhare liye sheet kholi, aur wahan `45292` wala cell **1 January 2024** dikhata hai. Ek zyada matlab ek din zyada, aur point ke baad ka hissa din ka wo hissa hai jo beet chuka: `45292.75` matlab 1 January 2024, 18:00.

**`read_handovers(cells)` likho.** Har cell ke liye, usi kram mein, ye do:

- number, ya aisa text jo number hai jaise `"45292.75"`: date aur time `2024-01-01 18:00` ki tarah, **sabse paas ke minute** tak round karke. Agar round kiya time 00:00 ho to sirf date do, `2024-01-01` ki tarah;
- `null`, khaali text ya ek space ka text: `None`;
- koi aur text: wahi text.

Koi bhi time do minute ke theek beech mein nahi hota.
