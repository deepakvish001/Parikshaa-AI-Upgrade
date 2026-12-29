Metro ke bees stations naya ticket software chalate hain, baaki sab abhi purana. Shukravaar ki shaam bank das minute dheema tha, alarm ne "bahut errors" dekhe, aur naya version wapas le liya gaya, jabki wo theek tha. Hafte bhar baad wo sach mein kuch shaant stations par kharaab tha, aur somvaar tak kisi ko pata nahi chala.

Ab har minute kisi ko faisla karna hai, aur naye version ko **unhi minutes ke purane version** se milana hai.

**Class `Watch` likho.** `Watch(rules)` ek baar banti hai. `minute(new, old)` har minute har group ki report ke saath call hota hai: `{"tries": 40, "errors": {"printer": 2, "declined": 5}}`, yaani kitne ticket try hue aur kaunsi kism ke kitne fail hue. Wo `"stay"`, `"next"` (version aur stations ko do) ya `"go back"` return karta hai.

`rules` mein poore numbers aur ek list hai:

- `window`: har group ke liye pichhle `window` minutes ki reports jodo, ye wala bhi;
- `ignore`: aise errors ki kism jisme yahan kisi ki galti nahi, jaise bina paise ka card: inhe kabhi mat gino;
- `enough`: agar window mein naye group ke tries isse kam hain, to `"stay"` return karo aur neeche ki dono gintiyan waisi hi rehne do;
- `least` aur `times`: minute **kharaab** hai agar window mein naye group ke kam se kam `least` errors hain **aur** uska error rate (errors divided by tries) purane group ke rate ke `times` guna se **zyada** hai. Purane group ka koi try na ho to uska rate 0 hai. Baaki har minute **achha** hai;
- `bad`: lagataar itne kharaab minutes ke baad `"go back"` return karo;
- `good`: lagataar itne achhe minutes ke baad `"next"` return karo.

Warna `"stay"` return karo. Achha minute kharaab ki ginti ko 0 kar deta hai, aur kharaab achhe ki.

`"next"` ke baad group mein aur stations aa jaate hain, isliye sab naye sire se shuru hota hai: dono gintiyan 0, aur pehle ka koi minute window mein nahi. `"go back"` ke baad jawab hamesha `"go back"` hai.
