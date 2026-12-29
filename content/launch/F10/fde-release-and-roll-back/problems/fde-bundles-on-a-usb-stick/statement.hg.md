Metro ke control room mein internet nahi hai, order se. Harish updates wahan USB stick par le jaata hai. Ek baar ek file aadhi hi copy hui, aur saath machines aadhe fare table ke saath chalu ho gayi. Ab tumhara installer pehle stick ko dekhta hai.

**`read_stick(runs, bundles)` likho.** `runs` wo version hai jo machines chala rahi hain. Har bundle unhe ek theek version se ek naye version par le jaata hai, aur ek dict hai:

- `name`;
- `manifest`, JSON mein ek **text**: `{"from": "5.1.0", "to": "5.2.0", "files": [{"path": "app.txt", "bytes": 8, "sha256": "…"}]}`;
- `phone`, manifest ke text ke SHA-256 (hex mein) ke pehle 12 characters, theek us text ke jo pack hua tha. Office ise phone par padh kar sunata hai;
- `files`: stick par bundle ke folder mein sach mein kya pada hai, har path ke saath uska content text mein.

Saare text UTF-8 maane jaate hain. Bundle **kharaab** hai, inme se jo pehla reason sach ho uski wajah se:

1. `"manifest"`: manifest ka text `phone` se nahi milta. Uske andar ki kisi baat par bharosa mat karo, ho sakta hai wo JSON hi na ho;
2. `"path"`: manifest ka koi path `/` se shuru hota hai, ya `/` ke beech ka uska koi hissa `..` hai. Wo folder ke bahar likh dega;
3. `"missing"`: manifest ki koi file stick par nahi hai;
4. `"extra"`: koi file stick par hai, par manifest mein nahi;
5. `"changed"`: kisi file ke bytes ki ginti ya SHA-256 wo nahi jo manifest kehta hai.

Phir chuno ki kaunse bundles ek ke baad ek install karne hain, **sirf achhe wale**, har ek us version se shuru ho jahan tak pichhla le gaya:

- jitna naya version ho sake wahan pahuncho (`5.10.0`, `5.9.0` se naya hai);
- unme se sabse kam bundles wala raasta lo;
- phir bhi kai lists bachein, to wo lo jo pehle aati hai jab naamon ki lists alphabetical kram mein milayi jaayein, pehla naam pehle naam se.

`{"bad": {name: reason}, "install": [names in order], "version": the version at the end}` return karo. Kuch bhi fit na ho to `install` khaali hai aur `version`, `runs` hai.
