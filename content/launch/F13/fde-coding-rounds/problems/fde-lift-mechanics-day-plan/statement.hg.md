Ek din ka plan banao: har lift repair call ko ek mechanic aur ek time do. **`plan_day(calls, mechanics, travel)` likho.**

Chennai ke dispatcher Mr. Karim ye har subah haath se karte hain. Program **bilkul waisa hi** kare, taaki wo aankh se check kar sakein.

- Times `"09:30"` jaise texts hain. `minutes("09:30")` yaani `570`, aur `clock(570)` yaani `"09:30"`, diye hue hain.
- `travel[a][b]`: do areas ke beech ki drive, minutes me, dono taraf barabar, ek hi area ke andar bhi.
- Mechanic ke paas `name`, `base` (ek area), `skills`, `from` aur `to` hain. Wo base se sabse jaldi `from` par nikalta hai aur `to` tak **base par wapas** hona chahiye.
- Call me `id`, `area`, `skill`, `minutes` (kaam ki lambai), `from` aur `to` (kaam inke beech **shuru** ho, dono shaamil; khatam baad me ho sakta hai) aur `stuck` (`true`: lift me koi phansa hai) hain.

**Pehle kaunsi call?** Stuck wali, phir baaki. Har group me jiska `to` pehle hai, phir `id` alphabetical order me. Lagayi hui call phir kabhi nahi hilti.

**Kise milegi?** Us skill wale har mechanic ko dekho aur **uske din ke har gap** ko: pehli call se pehle, do calls ke beech, aakhri ke baad. Kaam jitna jaldi ho sake shuru hota hai, par pichhli jagah se drive poori hone se pehle nahi, aur call ke `from` se pehle nahi. Gap tab chalega jab ye shuruaat call ke `to` ke baad na ho, aur wo phir agli call par, ya base par, time se pahunche. Chuno

1. sabse jaldi shuruaat;
2. barabar ho to chhota **detour**: call tak ki drive jama aage ki drive, minus un do jagahon ke beech ki seedhi drive;
3. barabar ho to alphabet me pehla naam.

**Ek dict return karo**: `days`, **har** mechanic ke naam se uski `[id, beginning]` (shuruaat ka time) ki list time ke order me; aur `left`, `{"id": …, "why": …}` ki list us order me jisme tumne koshish ki. `why` `skill` hai agar wo skill kisi ke paas nahi, warna `time`.
