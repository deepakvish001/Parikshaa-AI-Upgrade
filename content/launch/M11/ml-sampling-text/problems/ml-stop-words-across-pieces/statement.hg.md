Generator apni line **pieces** me likhta hai; jaise hi ab tak ke text me koi **stop word** aaye, use rok do.

Piece ek word, aadha word ya ek letter ho sakta hai. Pieces bina kisi cheez ke jud jaate hain; space `_` likha jaata hai. Stop word ek piece me shuru hokar baad wale me khatam ho sakta hai. Har piece ke baad ab tak ka text dekho:

- Usme koi poora stop word nahi, to agla piece padho.
- Kam se kam ek ho, to padhna khatam. Ab tak ke text ke saare stop words me se **sabse pehle wale** ke **shuru** hone ki jagah lo. Us jagah se pehle ka text rakho; wahan se aage sab phenk do.

Koi stop word kabhi na aaye to saare pieces padhe jaate hain aur poora text rakha jaata hai.

**`cut_at_stop(pieces, stops)` likho.** Dono khaali na hone wali strings ki lists hain. Rakha hua text (khaali ho sakta hai) aur padhe pieces ki ginti return karo.
