Reviews (words ki lists) ko ek chaudai wali word ids ki table banao.

**Word list, sirf `train` se.** Har word gino (ek review mein do baar to 2). Kam se kam `min_count` baar aane wale words rakho, ginti se order, badi pehle; tie alphabetically. Zyada se zyada `max_words` (pehle wale).

**Ids.** `0` padding, `1` unknown word; list ke words ko order mein `2, 3, 4, ...`, yaani ids 2, 3 aur aage jaane pehchane words hain.

**Rows.** `new` ka har review `width` ids banta hai. Lamba review apne **aakhri** `width` words rakhta hai; chhota left se shuru hota hai aur right mein `0` se bharta hai.

**`reviews_to_rows(train, new, min_count, max_words, width)` likho.** Return karo:

- `words`: id order mein word list
- `ids`: integers `(len(new), width)`
- `mask`: same shape, asli word ke liye `1` (unknown bhi asli), padding par `0`
- `share`: `1` wali ids divide `mask` ke ones, koi na ho to `0`
