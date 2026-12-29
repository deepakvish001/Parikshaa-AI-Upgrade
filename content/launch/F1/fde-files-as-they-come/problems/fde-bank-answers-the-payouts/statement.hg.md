Payment ke din dairy cooperative apne bank ko members ke payouts ki file bhejta hai. Agli subah bank jawab bhejta hai: kaunsa payout ho gaya aur kaunsa wapas aaya. Usme na commas hain, na header. Har field ki line par apni jagah hai, jo spaces ya zeros se bhari hoti hai:

```
H20261114 SOUTH BRANCH
D00417001ASHA DEVI 00125000 OK
D00417009BHOLA     00098050-OK
D51200344MEENA K
T0003
```

Layout bank ke kaagaz par likha hai: har field ka naam, uski pehli aur aakhri position, aur uska kind. **Positions 1 se gini jaati hain, aur aakhri position field ka hissa hai.** Ek position ek character hai. Jaise `["status", 29, 30, "text"]` 29th aur 30th character hai.

**`read_answer(text, layout)` likho.** Har payout ka ek dict return karo, field ke naam se value tak, file ke kram mein.

- Sirf `D` se shuru hone wali line payout hai. Head `H` aur tail `T` nahi.
- Kind `text`: dono kinaaron ke spaces kaato aur kuch mat badlo. Account number ek text hai: uske aage ke zeros zaroori hain.
- Kind `paise`: poora number jiske aage zeros hain. Minus digits ke **peeche** lagta hai: `00098050-` matlab `-98050`, yaani wapas aaya paisa. Field mein sirf spaces hon to value `None` hai.
- Kisi mail program ne lines ke ant ke spaces kaat diye, isliye line jaldi khatam ho sakti hai. Jo wahan nahi hai wo spaces gina jaata hai.

Line `\n` ya `\r\n` par khatam ho sakti hai; dono field ka hissa nahi hain.
