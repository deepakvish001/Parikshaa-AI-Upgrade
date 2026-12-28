Ek kapde ki dukaan chahti hai ki model uske reviews padhe. Model table mein numbers leta hai, isliye har word ko ek number chahiye aur har review ki chaudai barabar chahiye.

**Step 1: word list, sirf purane reviews se.** Gino ki `train` mein har word kitni baar aata hai (ek review mein do baar aaye to do gino). Wo words rakho jo kam se kam `min_count` baar aate hain. Unhe count ke hisaab se lagao, sabse bada pehle; barabar count wale alphabetical order mein. Agar `max_words` se zyada bachen, to pehle `max_words` rakho.

**Step 2: ids.** Id `0` padding hai (khaali jagah) aur id `1` unknown word hai. List ke words ko unke order mein `2, 3, 4, ...` milte hain.

**Step 3: rows.** `new` ka har review `width` ids ki ek row banta hai. Lamba review apne **aakhri** `width` words rakhta hai, kyunki log apna faisla ant mein likhte hain. Chhota review left se shuru hota hai aur right mein `0` se bharta hai.

**`reviews_to_rows(train, new, min_count, max_words, width)` likho.** `train` aur `new` reviews ki lists hain, aur ek review words ki list hai. Chaar cheezen return karo:

- `words`: word list, apni ids ke order mein
- `ids`: `(len(new), width)` shape ka integer array
- `mask`: usi shape ka integer array, jahan asli word hai wahan `1` (unknown word bhi asli hai) aur padding par `0`
- `share`: `1` ke barabar ids ki ginti, `mask` ke ones ki ginti se divide karke, ya `0` agar mask mein koi one nahi
