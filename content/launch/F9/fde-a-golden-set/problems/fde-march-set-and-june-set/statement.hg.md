March mein crop advice line ke helper ne 50 mein se 41 test sawaal sahi kiye, June mein 52 mein se sirf 37. Funder poochhta hai: "Kya wo kharaab ho gaya?" Par beech mein set hi badal gaya tha: naye sawaal aaye, jawab sudhre, kuch hata diye gaye.

**`compare(log, old, new)` likho.** `log` badlaavon ki list hai, usi kram mein jismein wo kiye gaye. Har ek mein `v`, yaani set ka wo version jiska wo hissa hai, `op` aur `id` hain:

- `"add"`: sawaal apne `text` aur `answer` ke saath set mein aata hai.
- `"fix"`: entry mein naya `text`, naya `answer` ya dono hain. Jiska naam nahi hai wo pehle jaisa rehta hai.
- `"retire"`: sawaal set se nikal jaata hai. Baad mein use phir add kiya ja sakta hai.

List mein aage badhte hue `v` kabhi chhota nahi hota. **Set ka version `x`** wo hai jo `x` ya usse kam `v` wali saari entries ke baad banta hai.

`old` aur `new` do test runs hain, har ek dict mein `v`, yaani usne kaunsa version liya, aur `passed`, yaani jin ids ka jawab achha tha.

Sawaal **fair** hai jab wo dono versions mein ho aur uska `text` **aur** `answer` dono mein ek hi ho. Ye lautao:

- `old`: purane run ke poore version par `[passed, questions]`;
- `new`: naye run ke liye wahi;
- `fair_old`, `fair_new`: wahi dono lists, par sirf fair sawaalon par.
