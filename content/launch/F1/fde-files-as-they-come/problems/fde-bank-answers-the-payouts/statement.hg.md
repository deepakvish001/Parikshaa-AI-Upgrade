Bank ki file padho, jisme har field ki line par pakki jagah hai, aur har payout ka ek dict banao.

Dairy cooperative bank ke through members ko paisa deta hai. Bank ka jawab batata hai ki kaunsa payout ho gaya aur kaunsa wapas aaya:

```
H20261114 SOUTH BRANCH
D00417001ASHA DEVI 00125000 OK
D00417009BHOLA     00098050-OK
D51200344MEENA K
T0003
```

**`read_answer(text, layout)` likho.** `layout` mein har field ka naam, pehli position, aakhri position aur kind hai. **Positions 1 se gini jaati hain, aur aakhri position field ka hissa hai:** `["status", 29, 30, "text"]` 29th aur 30th character hai.

- Sirf `D` se shuru hone wali line payout hai, head `H` ya tail `T` nahi.
- Kind `text`: dono kinaaron ke spaces kaato, aur kuch mat badlo. Aage ke zeros rehte hain.
- Kind `paise`: poora number jiske aage zeros hain. Minus digits ke **peeche** lagta hai: `00098050-` matlab `-98050`. Sirf spaces wala field `None` hai.
- Line jaldi khatam ho sakti hai. Jo wahan nahi hai wo spaces gina jaata hai.
- Line `\n` ya `\r\n` par khatam hoti hai; dono field ka hissa nahi hain.

**Ek list return karo jisme har payout ka ek dict ho, field ke naam se value tak, file ke kram mein.**
