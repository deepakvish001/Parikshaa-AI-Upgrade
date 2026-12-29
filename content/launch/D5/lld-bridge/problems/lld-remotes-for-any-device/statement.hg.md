**Do remotes, `Remote` aur `SmartRemote`, aur do devices, `Tv` aur `Fan`, likho**, taaki har remote har device ke saath chale.

`Device` interface diya hua hai: `isOn()`, `power(on)`, `level()`, `setLevel(level)` aur `topLevel()`. Dono devices band shuru hote hain. Unka level band hote hue bhi set ho sakta hai, aur range se bahar ka level sabse paas wala allowed level ban jaata hai.

- `Tv()`: level `0` se `40`, shuru `10` par. Band karne par level wahi rehta hai.
- `Fan()`: level `1` se `5`, shuru `1` par. Har `power(false)` level ko wapas `1` kar deta hai.

`Remote(device)`:

- `press()` device ko on se off ya off se on karta hai aur batata hai ki ab wo on hai ya nahi.
- `up()` aur `down()` wo level dete hain jo baad mein device par hai. Device on ho to `up()` pehle `level + 1` bhejta hai, par `topLevel()` par kuch nahi; `down()` pehle `level - 1` bhejta hai, par `0` par kuch nahi. Off ho to wo kuch nahi bhejte.

`SmartRemote(device)` `Remote` ko extend karta hai. Wo mute bhi ho sakta hai; shuru mein mute nahi hota.

- `mute()`: device off ho to kuch nahi hota. Warna pehli call abhi ka level yaad rakhti hai aur `0` bhejti hai; agli call yaad rakha level bhejti hai aur mute khatam karti hai. Device ka level deta hai.
- `up()` aur `down()`: mute ho aur device on ho, to pehle yaad rakha level bhejte hain aur mute khatam karte hain, phir apna aam step karte hain.
- `press()` koi level bheje bina mute khatam karta hai.
- `jump(level)`: yaad rakha level bheje bina mute khatam karta hai, device off ho to on karta hai, phir `level` aur `topLevel()` mein se chhota bhejta hai. Device ka level deta hai.
- `connect(device)`: mute ho to pehle purane device ko yaad rakha level bhejta hai, wo on ho ya off, aur mute khatam karta hai. Uske baad remote naye device ke saath kaam karta hai.

**Do remotes ek hi device rakh sakte hain**, isliye haal device se poocho. Program ka apna device hai, `Heater`, jo har `power` aur `setLevel` likh leta hai. Usse poochna free hai.

Python mein methods ke naam `is_on`, `set_level` aur `top_level` hain.
