Do test runs ko fair tareeke se compare karo, jabki beech mein test set badal gaya tha.

Crop advice line ke helper ka score June mein March se kam raha. Par beech mein sawaal jode, sudhaare aur hataye gaye.

**`compare(log, old, new)` likho.** `log` badlaavon ki list hai, sabse purana pehle. Har ek mein `v` (set ka uska version), `op` aur `id` hain:

- `"add"`: sawaal apne `text` aur `answer` ke saath set mein aata hai.
- `"fix"`: sawaal ko naya `text`, naya `answer` ya dono milte hain. Jo nahi badla wo pehle jaisa rehta hai.
- `"retire"`: sawaal set se nikal jaata hai. Baad mein use phir add kiya ja sakta hai.

List mein aage badhte hue `v` kabhi chhota nahi hota. **Set ka version `x`** wo hai jo `x` ya usse kam `v` wali saari entries ke baad banta hai.

`old` aur `new` do runs hain, dicts jinmein `v` (kaunsa version liya) aur `passed` (jin ids ka jawab achha tha) hain.

Sawaal **fair** hai jab wo dono versions mein ho aur uska `text` **aur** `answer` dono mein ek hi ho.

Ek dict **return karo** jismein ho:

- `old`: purane run ke poore version par `[passed, questions]`;
- `new`: naye run ke liye wahi;
- `fair_old`, `fair_new`: wahi dono lists, par sirf fair sawaalon par.
