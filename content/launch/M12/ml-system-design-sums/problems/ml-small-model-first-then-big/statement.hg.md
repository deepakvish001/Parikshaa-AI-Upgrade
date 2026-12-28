Rider cab app ke helper ko kiraye, khoye bag, refund wagairah ke baare mein likhte hain. Har tarah ka sawaal ek **slice** hai, number 0 se. Chhota model sasta hai, bada mehnga hai aur zyadatar behtar. Har slice $g$ ko ek **line** milti hai, aur us slice ka sawaal aise chalta hai:

- Chhota model jawab deta hai aur batata hai ki wo kitna pakka hai, `conf`, 0 se 1 tak. Iska kharch `small[g]` hai.
- `conf` line ke **barabar ya zyada** ho to uska jawab liya jaata hai. Warna bade model se bhi poocha jaata hai, `big[g]` aur dekar, aur bade model ka jawab liya jaata hai.

Slice ki line usi ke sawaalon ki `conf` values mein se ek hai, ya `2.0`. Line `2.0` ho to chhota model **chhod** diya jaata hai: slice ka har sawaal seedha bade model ko jaata hai aur sirf `big[g]` lagta hai. Jis slice mein koi sawaal nahi uski line `2.0` hai aur kharch zero.

Ek test din se tumhe har sawaal ka slice, `conf`, aur dono models ka jawab sahi tha ya nahi (`small_ok`, `big_ok`, 1 ya 0) pata hai.

App ka vaada hai ki **saare sawaal milakar** kam se kam `target` percent ko sahi jawab mile: right $\cdot\, 100 \ge$ `target` $\cdot\, n$. Ek slice kamzor ho sakta hai agar baaki use sambhal lein.

**`cheapest_cascade(small, big, slice_of, conf, small_ok, big_ok, target)` likho.** Vaada nibhane wali sabse sasti lines ke liye `(cost, right, lines)` return karo, ya `None` agar koi chunaav vaada nahi nibhata. Kai ka kharch barabar ho to **sabse zyada sahi jawab** wala lo; phir bhi kai hon to lines ki lists slice 0 se milao aur pehle farq par chhoti line wala lo.
