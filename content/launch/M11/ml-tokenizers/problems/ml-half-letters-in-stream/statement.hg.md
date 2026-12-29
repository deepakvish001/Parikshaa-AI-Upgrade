Model ke **tokens** ki stream se UTF-8 decode karo, aur har letter poora hote hi dikhao.

Token bytes (0 se 255 ke numbers) ki chhoti row hai, aur letter ke beech me khatam ho sakta hai: Hindi letter 3 bytes leta hai, emoji 4. Har token ke baad screen par ab pakke ho chuke saare letters dikhne chahiye, aur sirf wo bytes roko jo abhi letter ban sakte hain. Ek baar dikhaya text wapas nahi liya ja sakta.

**Poora letter** in byte rows me se ek hai (yahi UTF-8 hai):

| first byte | next bytes |
|---|---|
| 0 to 127 | none |
| 194 to 223 | one from 128 to 191 |
| 224 to 239 | two from 128 to 191; after 224 the first of them is at least 160, after 237 at most 159 |
| 240 to 244 | three from 128 to 191; after 240 the first of them is at least 144, after 244 at most 143 |

Bytes toote bhi ho sakte hain. Stream ko pehle byte se padho:

- yahan poora letter shuru hota ho to dikhao aur uske baad chalo;
- ab tak aaye bytes kisi poore letter ki sirf shuruaat hon to unhe **roko** aur intezaar karo;
- warna ye **ek** byte toota hai: uske liye code point 65533 wala nishaan dikhao aur theek agle byte se chalo.

Stream khatam ho to aur kuch nahi aayega, isliye roka hua har byte toota hai aur ek ek nishaan deta hai.

**Class `LetterWindow` likho**, do methods ke saath. `push(piece)` ek token ke `bytes` leta hai aur abhi screen par jodne wali string return karta hai (khaali ho sakti hai). `close()` ant me ek baar bulaya jaata hai aur aakhri string return karta hai. Token me koi byte na ho, ye bhi ho sakta hai.

Class ke aas paas ka program har case ke liye nayi window banata hai aur har call ka return print karta hai.
