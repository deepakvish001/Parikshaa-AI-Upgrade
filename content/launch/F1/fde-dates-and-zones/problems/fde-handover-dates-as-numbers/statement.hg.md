Spreadsheet ke us column ko wapas dates aur times mein badlo jisme dates number ban gayin.

Ek crane yard ne apne handovers export kiye. Manager ne har jagah date hi likhi thi, par column aisa dikhta hai: `45292`, `45292.75`, `2026-03-04`, `not yet`.

Spreadsheet date ko dinon ki ginti ki tarah rakhti hai. `45292` matlab **1 January 2024**, aur ek zyada matlab ek din zyada. Point ke baad ka hissa din ka wo hissa hai jo beet chuka: `45292.75` matlab 1 January 2024, 18:00.

**`read_handovers(cells)` likho. Ek list return karo jisme har cell ki ek value ho, usi kram mein:**

- Number, ya aisa text jo number hai jaise `"45292.75"`: date aur time `2024-01-01 18:00` ki tarah, **sabse paas ke minute** tak round karke (theek beech mein kabhi nahi hota). Round kiya time 00:00 ho to sirf date, `2024-01-01` ki tarah.
- `null`, khaali text ya ek space ka text: `None`.
- Koi aur text: wahi text.
