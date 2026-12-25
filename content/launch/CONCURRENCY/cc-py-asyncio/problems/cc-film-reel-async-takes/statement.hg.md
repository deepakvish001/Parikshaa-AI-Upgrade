Film set par har reel apne camera se check hoti hai. Check khatam hone par camera off hona chahiye, chahe director beech mein rok de.

**Do classes likho.**

`Camera(studio, reel)` ko `async with` ke saath use karte hain. Andar aate waqt wo `await studio.switch_on(reel)` karta hai aur usse mila handle wapas deta hai. Bahar jaate waqt wo `await studio.switch_off(handle)` karta hai. Block ke andar aaya exception phir bhi bahar wale code tak pahunchna chahiye.

`Takes(read)` ko `async for` ke saath use karte hain. `await read()` tape ka agla number deta hai:

- positive number achha take hai: use bahar do;
- `0` kharab take hai: use skip karo;
- `-1` reel ka ant hai: loop khatam. Uske baad ke numbers kisi aur film ke hain, isliye **`read` phir kabhi mat bulao**, chahe koi is object se ek aur take maange.

Classes ke aas paas ka program saari reels ek saath check karta hai. Jab koi achha take us reel ke stop number ke barabar ho, director reel ko turant rok deta hai. Jo loop apne aap khatam ho, uske baad wo usi `Takes` object se do baar aur maangta hai.
