USB stick par kharaab update bundles dhoondho, phir chuno ki kaunse achhe bundles ek ke baad ek install karne hain.

Metro ke control room mein internet nahi hai, isliye updates stick par aate hain. Ek baar ek file aadhi hi copy hui, aur saath machines aadhe fare table ke saath chalu ho gayi.

**`read_stick(runs, bundles)` likho.** `runs` machines ka abhi ka version hai. Har bundle unhe ek theek version se ek naye version par le jaata hai:

- `name`;
- `manifest`: JSON mein ek **text**: `{"from": "5.1.0", "to": "5.2.0", "files": [{"path": "app.txt", "bytes": 8, "sha256": "…"}]}`;
- `phone`: pack hue manifest ke text ke SHA-256 (hex mein) ke pehle 12 characters;
- `files`: stick par sach mein kya hai, har path ke saath uska content text mein.

Saare text UTF-8 maane jaate hain. Bundle **kharaab** hai, inme se jo pehla reason sach ho uski wajah se:

1. `"manifest"`: manifest ka text `phone` se nahi milta. Uski kisi baat par bharosa mat karo, ho sakta hai wo JSON hi na ho.
2. `"path"`: manifest ka koi path `/` se shuru hota hai, ya `/` ke beech ka uska koi hissa `..` hai.
3. `"missing"`: manifest ki koi file stick par nahi hai.
4. `"extra"`: stick ki koi file manifest mein nahi hai.
5. `"changed"`: kisi file ke bytes ki ginti ya SHA-256 wo nahi jo manifest kehta hai.

**Sirf achhe bundles** install karo, har ek us version se shuru ho jahan tak pichhla le gaya:

- jitna naya version ho sake wahan pahuncho (`5.10.0`, `5.9.0` se naya hai);
- unme se sabse kam bundles lo;
- phir naamon ki wo list lo jo alphabetical kram mein pehle aati hai, naam dar naam mila kar.

**`{"bad": {name: reason}, "install": [names in order], "version": the version at the end}` return karo.** Kuch bhi fit na ho to `install` khaali hai aur `version`, `runs` hai.
