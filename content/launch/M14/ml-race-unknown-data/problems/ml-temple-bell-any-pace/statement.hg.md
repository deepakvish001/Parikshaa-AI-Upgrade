Ek mandir mein ghanti ki kuch dhunein hain, har tarah ki pooja ke liye ek. Aangan mein rakha phone ek second mein kai baar likhta hai ki ghanti kitni tez hai, isliye ek baar ka bajna numbers ki ek row ban jaata hai.

Tumhe kuch recordings dhun ke naam ke saath milti hain aur bahut saari bina naam ke. **Jis recording ka naam nahi hai, uski dhun batao.** Koi bhi tareeka chalega; sirf score gina jaata hai.

Mandir ka record rakhne wala data ke baare mein ye kehta hai:

- Dhun yaani choton ka ek tay kram, kuch halki, kuch zor ki. Har chot turant tez hoti hai aur phir dheere dheere mit jaati hai.
- Alag alag log bajate hain. Koi tez hai, koi dheema, aur zyadatar log dhun ke **beech mein** apni raftaar badal dete hain. Isliye ek hi dhun ki do recordings ki lambai kam hi barabar hoti hai.
- Phone ghanti se hamesha ek hi doori par nahi hota, aur sadak ka thoda shor bhi hai. Recording ke shuru ya ant mein thodi khamoshi ho sakti hai.

**`name_tunes(train, labels, queries, k)` likho.** `train` aur `queries` alag alag lambai ke 1-D float arrays ki lists hain. `labels` 1-D whole-number array hai jisme `train` ki har row ki dhun (`0` se `k - 1`) hai. `queries` ki har row ke liye ek dhun number return karo, usi kram mein.

Judge ek test file ke saare cases ko ek saath leta hai:

$$\text{score} = \frac{\text{recordings named right}}{\text{all recordings to be named}}$$

File tab accept hoti hai jab score **kam se kam 0.80** ho. Samples mein dikhaye jawab hamare apne solution ke hain; tumhare alag ho sakte hain.

Case ki pehli line ek ticket hai. Uske pehle do numbers judge ki raseed hain aur unmein koi ishaara nahi hai.
