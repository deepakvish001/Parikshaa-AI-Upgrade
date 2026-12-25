Ek railway station subah hi apni saari train announcements plan kar leta hai. Har train ek object hai `{ id, start, repeats, gap, platform }`. Uski announcement `repeats` baar hoti hai: minute `start` par, phir har `gap` minute par.

**`planAnnouncements(trains, schedule, say)` likho.** `schedule(minute, fn)` `fn` ko rakh leta hai, aur program use baad mein us minute par bulata hai. Har announcement ke liye ek function schedule karo jo `say(id, platform, call, repeats, serial)` bulaye:

- `call` is train ki pehli announcement ke liye `1` hai, agli ke liye `2`, aur aise hi aage;
- `serial` station ki saari announcements ko `1` se number deta hai, planning ke order mein: list mein train dar train, aur ek train ke andar call dar call;
- `platform` train ka platform hai **bolne ke waqt**. Tumhare plan karne ke baad program `train.platform` badal sakta hai.

`serial` ke order mein hi schedule karo. Tab ek hi minute ki announcements usi order mein boli jaati hain.
