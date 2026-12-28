Chitthiyan chhaantne wale office ko doosre sheher se ek taiyaar tokenizer mila. Wo **joins** ki table hai: row $r$ mein teen numbers hain, `left, right, made`, matlab `left` agar theek `right` se pehle khada ho to dono milkar ek token `made` ban sakte hain. Row ki jagah, sabse upar wali ki 0, uska **rank** hai.

Word kaatne ke liye uske symbols se shuru karo aur ye dohrao:

1. Padosiyon ke wo saare pairs dekho jo word mein **abhi** hain aur table mein bhi hain. Ek bhi na ho to word poora hua.
2. **Sabse kam rank** wala pair lo.
3. Word mein baayein se daayein jao aur is pair ki har jagah `made` rakho. Jo symbol abhi use ho gaya wo dobara use nahi hota: row `7, 7, 300` ke saath word `7 7 7` ban jaata hai `300 7`.

Table haath se banayi gayi hai, isliye sirf itna maan kar chalo:

- `made` rank ke baare mein kuch nahi batata. Bada number sabse upar ho sakta hai.
- Do rows alag alag pairs se wahi token bana sakti hain.
- Kisi row ko aisa token chahiye ho sakta hai jo sirf uske **neeche** wali row banati hai.

**`encode_words(words, table)` likho.** `words` alag alag lambai ke 1-D `int64` arrays ki list hai, aur `table` shape `(m, 3)` ka `int64` array hai jiski rows mein pairs alag alag hain. Ek list return karo jisme har word ke tokens ka ek 1-D integer array ho, usi kram mein. Inputs ko mat badalna. Text ke kai words ek jaise hote hain, aur iska faayda uthana chahiye.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
