Ek letter sorting office har parcel ka label whole numbers ki list banakar rakhta hai. In numbers ko **ids** kehte hain. Baad mein ids se wapas text banta hai. Text **bilkul** waisa hi wapas aana chahiye, ek-ek letter same.

Starter mein office ka program hai, aur wo toota hua hai. Single blank wale chhote English labels theek wapas aate hain. Par jin labels mein kai blanks hain wo chhote hokar aate hain, aur Hindi ke naam ajeeb signs bankar aate hain.

Program ko ye rules maanne chahiye. `words` mein `v` alag-alag strings hain.

- Text ko **chunks** mein kaato. Har blank apne aap mein ek chunk hai; blank matlab sirf space (code 32), tab (code 9) ya new line (code 10). Blanks ke beech baaki letters ki sabse lambi run ek chunk hai.
- Jo chunk `words[k]` ke barabar hai wo ek hi id `k` banta hai. Poora chunk match hona chahiye.
- Baaki har chunk apne UTF-8 bytes se likha jaata hai, usi order mein. UTF-8 text rakhne ka aam tareeka hai: har letter 1 se 4 bytes leta hai, aur byte 0 se 255 tak ka number hai. Byte `b` ki id `v + b` hai.

**`to_ids(text, words)` aur `to_text(ids, words)` ko theek karo.** Pehla string leta hai aur ids ki list return karta hai. Doosre ko sirf ids aur list milti hai, aur wo string return karta hai. Khaali text se koi id nahi banti.

Functions ke aas paas ka program code points (Unicode mein har letter ka number) se strings banata hai, dono functions chalata hai aur result print karta hai.
