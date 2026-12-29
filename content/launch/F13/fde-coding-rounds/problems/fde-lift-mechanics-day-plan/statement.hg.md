Chennai ki ek firm 900 lifts sambhaalti hai. Har subah dispatcher Mr. Karim calls ko pins se deewar par lagate hain. Wo batate hain ki kaise karte hain, aur chahte hain ki program **bilkul waisa hi** kare, taaki wo aankh se check kar sakein.

**`plan_day(calls, mechanics, travel)` likho.** Times `"09:30"` jaise texts hain; `minutes("09:30")` `570` deta hai aur `clock(570)` `"09:30"`, dono program mein pehle se hain. `travel[a][b]` do areas ke beech ki drive hai, minutes mein, dono taraf barabar, ek hi area ke andar bhi.

- Mechanic ke paas `name`, `base` (ek area), `skills`, `from` aur `to` hain. Wo apne base se sabse jaldi `from` par nikalta hai aur `to` tak **base par wapas** hona chahiye.
- Call mein `id`, `area`, `skill`, `minutes` (kaam kitni der ka hai), `from` aur `to` (kaam inhi times ke beech **shuru** hona chahiye, dono shaamil; khatam baad mein ho sakta hai) aur `stuck` (`true`: lift mein koi phansa hai) hain.

**Pehle kaunsi call?** Stuck wali, phir baaki. Har group mein pehle wo jiska `to` pehle hai, phir `id` alphabetical order mein. Lagayi hui call phir kabhi nahi hilti.

**Kise milegi?** Us skill wale har mechanic ko dekho aur **uske din ke har gap** ko: pehli call se pehle, do calls ke beech, aakhri ke baad. Gap mein kaam jitna jaldi ho sake shuru hota hai: pichhli jagah se drive poori hone se pehle nahi, aur call ke `from` se pehle nahi. Gap chalega agar ye shuruaat call ke `to` ke baad na ho, aur agar kaam aur drive ke baad wo apni agli call par, ya apne base par, time se pahunche. Chuno:

1. sabse jaldi shuruaat;
2. barabar ho to chhota **detour**: call tak ki drive jama aage ki drive, minus un do jagahon ke beech ki seedhi drive;
3. barabar ho to alphabet mein pehla naam.

Ek dict return karo: `days`, **har** mechanic ke naam se uski `[id, beginning]` (yaani shuruaat ka time) ki list time ke order mein; aur `left`, `{"id": …, "why": …}` ki list us order mein jisme tumne koshish ki. `why` `skill` hai agar kisi mechanic ke paas wo skill nahi, warna `time`.
