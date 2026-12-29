Recording string `s` hai, aur kisi phrase ka **count** wo ginti hai ki `s` me wo lagataar letters ke roop me kitni jagah aata hai (jagah overlap kar sakti hain). Round position `l` se `r` tak ke letters se shuru hota hai. **`q` rounds me se har ek ke liye Meera ke points minus Kabir ke points ki final value nikalo.**

- Dono baari-baari chalte hain, pehle Meera.
- Apni baari me player phrase ke **aage (shuru me) ek letter** jodta hai. Naya phrase `s` me aana chahiye.
- Phir us player ko naye phrase ke count ke barabar points milte hain.
- Koi letter na jud sake to round khatam. Jo jod sakta hai use jodna padta hai.
- Har player chahta hai ki **apne points minus doosre ke** jitna ho sake bade hon, aur dono perfect khelte hain.

Rounds independent hain.

Function `duelScores(s, rounds)` likho (Python aur C me: `duel_scores`) jo ye values return kare.
