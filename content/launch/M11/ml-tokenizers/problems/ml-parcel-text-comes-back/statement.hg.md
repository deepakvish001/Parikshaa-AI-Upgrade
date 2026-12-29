**`to_ids(text, words)` aur `to_text(ids, words)` theek karo** taaki text ko **ids** me aur wapas badalne par **bilkul** wahi text mile. Abhi single blanks wale chhote English labels theek aate hain, par kai blanks wale labels chhote aate hain, aur Hindi naam ajeeb nishaan ban jaate hain.

Ye rules hain. `words` `v` alag strings ki list hai.

- Text **chunks** me kat ta hai. Har blank apna alag chunk hai; blank sirf space (code 32), tab (code 9) ya new line (code 10) hai. Blanks ke beech baaki letters ka har sabse lamba run ek chunk hai.
- `words[k]` ke barabar chunk ek id `k` banta hai. Match poore chunk ka hona chahiye.
- Koi aur chunk apne UTF-8 bytes me likha jaata hai, order me. UTF-8 text store karne ka aam tareeka hai: har letter 1 se 4 bytes leta hai, aur byte 0 se 255 ka number hai. Byte `b` id `v + b` banta hai.

Pehla function string leta hai aur ids ki list deta hai. Doosra sirf ids aur list leta hai aur string deta hai. Khaali text se koi id nahi.

Functions ke aas paas ka program code points (Unicode me har letter ka number) se strings banata hai, dono functions bulata hai aur result print karta hai.
