Har minute tay karo ki naya version ruke, aur stations par jaaye, ya wapas ho, use **unhi minutes ke purane version** se mila kar.

Metro ke bees stations naya ticket software chalate hain. Ek baar bank dheema tha, version kharaab laga aur bekaar mein wapas liya gaya. Baad mein wo sach mein kharaab tha, aur kisi ko pata nahi chala.

**Class `Watch` likho.** `Watch(rules)` ek baar banti hai. `minute(new, old)` har minute har group ki report ke saath call hota hai: `{"tries": 40, "errors": {"printer": 2, "declined": 5}}`, yaani kitne ticket try hue aur kaunsi kism ke kitne fail hue.

**Wo `"stay"`, `"next"` (version aur stations ko do) ya `"go back"` return karta hai.** `rules` mein hai:

- `window`: har group ke liye pichhle `window` minutes ki reports jodo, ye wala bhi.
- `ignore`: errors ki un kismon ki list jo kabhi nahi ginti.
- `enough`: agar window mein naye group ke tries isse kam hain, to `"stay"` return karo aur neeche ki dono gintiyan waisi hi rehne do.
- `least` aur `times`: minute **kharaab** hai agar window mein naye group ke kam se kam `least` errors hain **aur** uska error rate (errors divided by tries) purane group ke rate ke `times` guna se **zyada** hai. Purane group ka koi try na ho to uska rate 0 hai. Baaki har minute **achha** hai.
- `bad`: lagataar itne kharaab minutes ke baad `"go back"` return karo.
- `good`: lagataar itne achhe minutes ke baad `"next"` return karo.

Warna `"stay"` return karo. Achha minute kharaab ki ginti ko 0 kar deta hai, aur kharaab achhe ki.

`"next"` ke baad sab naye sire se shuru hota hai: dono gintiyan 0, aur pehle ka koi minute window mein nahi. `"go back"` ke baad jawab hamesha `"go back"` hai.
