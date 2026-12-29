Ek mineral company apna wagon book karne wala program naye sire se likh rahi hai. Railway ke paas test system nahi hai: har test call se asli rake book hota aur asli paisa lagta. Isliye team ne pichhla Tuesday record kiya, purane program ki har call railway ke jawab ke saath. Ab naya program railway ki jagah is tape se baat karega.

**`Tape` class likho** jisme teen methods hon.

`Tape(entries, ignore)`: `entries` recording hai, time ke order mein. Har entry mein `request` aur `answer` hai. Request mein `method`, `path`, `query` (dict) aur `body` (koi bhi JSON value ya `null`) hain.

`send(request)` **wahi** request ka record kiya hua jawab lautata hai. Do request ek hi hain jab `method`, `path`, `query` aur `body` barabar hon, jahan

- dict mein keys ka order matter nahi karta, list mein order matter karta hai;
- `1`, `"1"` aur `true` teen alag values hain, aur `null` wali key ka hona key ke na hone jaisa nahi hai;
- jis key ka naam `ignore` list mein hai (jaise `sent_at` ya `trace`, jo har run mein alag hote hain), wo compare karne se pehle hata di jaati hai, `query` aur `body` mein **kisi bhi gehraai par**.

Wahi request tape par kai baar ho sakti hai. Tab pehli call ko inme se pehla jawab milta hai, doosri ko doosra, aur aage aise hi. Jab saare baj chuke hon:

- `GET` sirf padhta hai, isliye use aakhri wala phir milta hai, chahe kitni baar pooche;
- baaki har method ke liye wo call tape par nahi hai: naya program ek baar zyada book kar raha hai, aur test ko ye dikhana hai.

Jo request tape par nahi hai uske liye `{"status": 0, "why": "not on the tape"}` return karo.

`unused()` un saari entries ki position (0 se) lautata hai jo kabhi nahi baji, chhoti pehle.

Jis program ka test ho raha hai wo mile hue jawab ko badal sakta hai, andar gehraai mein bhi. Tape ka agla jawab phir bhi waisa hi hona chahiye jaisa record hua tha.
