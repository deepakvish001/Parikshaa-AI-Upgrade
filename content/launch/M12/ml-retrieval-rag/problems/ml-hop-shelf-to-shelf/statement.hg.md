Ek college library apne notes ko links se jodti hai, taaki search ek note se doosre note par chhalaang laga sake aur zyada notes ko dekhna hi na pade. Links **floors** par hain. Sabse neeche wala floor saare notes ko jodta hai. Har upar wala floor sirf kuch notes ko jodta hai, lambi chhalaangon ke saath. Search sabse upar wale floor par note `start` se shuru hota hai aur neeche jaata hai.

Note A note B se **paas** hai agar question se uske seedhe distance ka square chhota hai, ya dono barabar hain aur A ki id chhoti hai.

**Sabse neeche wale ko chhod kar har floor par:** ek note par khade ho. Is floor par uske saare neighbours dekho. Agar unmein sabse paas wala tumhare note se paas hai, to wahan jao aur phir dekho. Nahi to usi note par rehte hue ek floor neeche jao.

**Sabse neeche wale floor par:** notes ki ek list rakho. Shuru mein usme sirf wo note hai jis par tum neeche aaye. Baar baar, list ka sabse paas wala aisa note lo jo is floor par **khola** nahi gaya, use kholo, aur uske saare neeche wale neighbours list mein daalo, har note zyada se zyada ek baar. Phir list ko uske `ef` sabse paas wale notes tak kaato. Jab list ka har note khul chuka ho, ruko. Jawab list ke `k` sabse paas wale notes hain, sabse paas wala pehle, ya poori list agar wo chhoti hai.

**Bill.** Note ka distance tab naapa jaata hai jab pehli baar zaroorat pade: `start` ka shuru mein, aur kisi bhi doosre note ka jab wo pehli baar neighbour ki tarah dekha jaaye. Phir question ka jawab milne tak wo saare floors par yaad rehta hai. Isliye question ka bill naape gaye **alag alag** notes ki ginti hai.

**`hop_search(notes, floors, start, queries, k, ef)` likho.** `notes` ka shape `(n, d)` aur `queries` ka shape `(q, d)` hai. `floors[0]` sabse upar wala floor hai aur aakhri sabse neeche wala; `floors[f][i]` floor `f` par note `i` ke neighbours ka array hai, badhte kram mein, shayad khaali. Har question ke liye ek pair return karo: bill aur ids ki list. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai, `floors` banata hai aur result print karta hai.
