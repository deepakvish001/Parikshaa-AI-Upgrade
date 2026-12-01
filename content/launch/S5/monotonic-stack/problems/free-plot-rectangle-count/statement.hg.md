Rampur ki gram panchayat ka ek khaali plot hai, jo naqshe par `n` rows aur `m` columns ke grid ki tarah bana hai. Har cell ya to khaali (`.`) hai ya kisi ped, patthar ya purane kuein se ruka hua (`#`).

Kisaan plot par kahin bhi ek chhota storage shed laga sakte hain, bas shed **poore cells ka rectangle ho, bhujaayein grid ki lines ke saath, aur uske neeche ka har cell khaali ho**. Meeting se pehle sarpanch jaanna chahte hain ki kitna chunaav hai.

**Shed ki alag-alag jagahon ki ginti print karo: poore cells ke aise rectangles jo poore khaali hain.**

Ek akela khaali cell bhi ek jagah hai. Do jagahein alag hain agar unki chaar bhujaaon me se kam se kam ek alag ho, chahe ek doosri ke andar ho. Agar har cell ruka hua hai, to 0 print karo.

Function `countSites(grid, n, m)` (Python aur C me: `count_sites`) likho jo ye number lautaye. `4 · 10^5` cells ke plot par har rectangle jaanchna bahut hi dheema hai; har row ke liye ek histogram banao aur stack use karo. Ginti lagbhag `8 · 10^10` tak ja sakti hai, isliye 64-bit integers lo.
