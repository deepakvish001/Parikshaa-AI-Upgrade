Ek letter sorting office mein ek screen hai jo address dikhati hai jab language model use likh raha hota hai. Model ek baar mein ek **token** bhejta hai. Token bytes (0 se 255 tak ke numbers) ki chhoti si line hai, aur wo letter ke beech mein khatam ho sakta hai: Hindi letter 3 bytes leta hai, emoji 4.

Har token ke baad screen par wo saare letters dikhne chahiye jo ab pakke hain, aur sirf wo bytes rokne hain jo abhi bhi letter ban sakte hain. Ek baar dikhaya text wapas nahi liya ja sakta.

**Poora letter** bytes ki in lines mein se ek hai (yahi UTF-8 hai):

| pehla byte | agle bytes |
|---|---|
| 0 se 127 | koi nahi |
| 194 se 223 | ek, 128 se 191 tak |
| 224 se 239 | do, 128 se 191 tak; 224 ke baad unmein pehla kam se kam 160, 237 ke baad zyada se zyada 159 |
| 240 se 244 | teen, 128 se 191 tak; 240 ke baad unmein pehla kam se kam 144, 244 ke baad zyada se zyada 143 |

Bytes toote hue ho sakte hain. Stream ko pehle byte se padho:

- agar yahan se poora letter shuru hota hai, to use dikhao aur uske baad se aage badho;
- agar ab tak aaye bytes kisi poore letter ki sirf shuruaat hain, to unhe **roko** aur intezaar karo;
- warna ye **ek** byte toota hai: uske liye code point 65533 wala sign dikhao aur theek agle byte se aage badho.

Stream khatam hone par aur kuch nahi aa sakta, isliye jo bytes ruke hain wo sab toote hain aur har ek ka ek sign banta hai.

**Class `LetterWindow` likho** jisme do methods hon. `push(piece)` ek token ke `bytes` leta hai aur wo string return karta hai jo abhi screen par jodni hai; wo khaali bhi ho sakti hai. `close()` ant mein ek baar chalta hai aur aakhri string return karta hai. Token mein ek bhi byte na ho, aisa bhi ho sakta hai.

Class ke aas paas ka program har case ke liye nayi window banata hai aur har call ka result print karta hai.
