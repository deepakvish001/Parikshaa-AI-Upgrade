Ready BPE tokenizer ki ranked **joins** table se words ko tokens me todo.

Table ki row $r$ me teen numbers `left, right, made` hain, matlab `left` theek `right` se pehle ho to ek token `made` ban sakta hai. Row ki jagah, sabse upar wali ke liye 0, uska **rank** hai. Word todne ke liye uske symbols se shuru karo aur dohrao:

1. Word ke **abhi** ke padosi pairs me se jo table me hain unhe dekho. Koi na ho to word ho gaya.
2. **Sabse kam rank** wala pair lo.
3. Word me baayein se daayein is pair ki har jagah ko `made` se badlo. Abhi use hua symbol dobara use nahi hota: row `7, 7, 300` ke saath word `7 7 7` `300 7` banta hai.

Table haath se bani hai, isliye isse zyada bharosa mat karo:

- `made` rank ke baare me kuch nahi batata. Bada number sabse upar ho sakta hai.
- Do rows alag pairs se same token bana sakti hain.
- Kisi row ko aisa token chahiye ho sakta hai jo sirf **neeche wali** row banati hai.

**`encode_words(words, table)` likho.** `words` alag lengths ke 1-D `int64` arrays ki list hai, aur `table` `(m, 3)` shape ka `int64` array jiski rows me pairs alag hain. Har word ke tokens ka ek 1-D integer array wali list, usi order me, return karo. Inputs ko mat badalna. Text ke kai words barabar hote hain, iska faayda uthao.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
