Sharma ji Rajendra Hostel ki canteen chalate hain. Har subah wo `r` rows aur `c` columns ka ek board chhoti letter tiles se bharte hain, har cell me ek chhota letter. Phir students ek khel khelte hain: wo kisi dish ka naam bolte hain, aur jo use board par sabse pehle dhoondh le use ek cup chai free milti hai.

Ek word **mil gaya** maana jaata hai agar tum use cells ki ek **trail** ki tarah trace kar sako:

- Kisi bhi aisi cell se shuru karo jisme pehla letter hai.
- Har agla letter aisi cell me hona chahiye jo pichhli cell ki **side wali padosi** ho: upar, neeche, left ya right. Kone (diagonal) wale padosi nahi ginte.
- Ek trail me **koi cell do baar use nahi ho sakti**.

Jaise, is board par

```text
chai
pohe
dosa
```

word `poha` mil jaata hai: beech ki row me `p`, `o` aur `h`, phir upar top row ke `a` par. Word `hoho` nahi milta. Do `h` aur unke beech ka `o` theek hain, par doosra `o` ya to pehle wali hi cell hota, ya aakhri `h` ka kone wala padosi.

**Har word ke liye `YES` print karo agar wo board par trace ho sakta hai, aur `NO` agar nahi.** Har word asli board par check hota hai; words board ko nahi badalte.

Ise ek recursive function `traceFrom(grid, word, k, i, j)` se likho (Python aur C me: `trace_from`; starter tumhari language ke exact parameters dikhata hai). Ye jawab deta hai: kya `word[k..]`, yaani letter `k` se aage ka word, cell `(i, j)` se shuru karke trace ho sakta hai? Agar cell board ke bahar hai ya usme `word[k]` nahi, to ye turant false lautata hai. Kisi cell ko do baar use hone se rokne ke liye, `word[k + 1]` ke liye 4 padosi try karne se pehle ye **cell me `#` likh deta hai**, aur baad me **letter wapas likh deta hai**. Ek doosra function `hasTrail(grid, word, have)` (Python aur C me: `has_trail`) pehle check karta hai ki board me word ka har letter kaafi baar hai (`have` board ke letters ginta hai), aur phir har cell ko shuruaat ki tarah try karta hai.
