Ek tape banao jo asli API ki jagah program ki calls ko record kiye hue jawab de.

Ek mineral company apna wagon book karne wala program naye sire se likh rahi hai. Railway ke paas test system nahi hai, aur har test call se asli paisa lagta. Isliye team ne purane program ki ek din ki calls railway ke jawab ke saath record ki.

**`Tape` class likho.**

`Tape(entries, ignore)`: `entries` recording hai, time ke order mein. Har entry mein `request` aur `answer` hai. Request mein `method`, `path`, `query` (dict) aur `body` (koi bhi JSON value ya `null`) hain.

**`send(request)` wahi request ka record kiya hua jawab lautata hai.** Do request ek hi hain jab chaaron hisse barabar hon:

- dict mein keys ka order matter nahi karta, list mein order matter karta hai;
- `1`, `"1"` aur `true` teen alag values hain, aur `null` wali key ka hona key ke na hone jaisa nahi hai;
- jis key ka naam `ignore` list mein hai (jaise `sent_at` ya `trace`), wo compare karne se pehle hata di jaati hai, `query` aur `body` mein **kisi bhi gehraai par**.

Wahi request tape par kai baar ho to pehli call ko pehla jawab milta hai, doosri ko doosra, aur aage aise hi. Saare baj chuke hon to `GET` ko aakhri wala phir milta hai, chahe kitni baar pooche. Baaki har method ke liye tab wo call tape par nahi hai.

Jo request tape par nahi hai uske liye `{"status": 0, "why": "not on the tape"}` return karo.

**`unused()` un saari entries ki position** (0 se) lautata hai jo kabhi nahi baji, chhoti pehle.

Program mile hue jawab ko badal sakta hai, andar gehraai mein bhi. Agla jawab phir bhi waisa hi hona chahiye jaisa record hua tha.
