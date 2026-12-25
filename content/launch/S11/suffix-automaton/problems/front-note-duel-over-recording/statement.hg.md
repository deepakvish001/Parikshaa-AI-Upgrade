Meera aur Kabir ek raga ki recording par khel khelte hain. Recording string `s` hai, har sur ka ek letter. Kisi phrase ka **count** wo ginti hai ki `s` me wo lagataar suron ke roop me kitni jagah aata hai (jagah overlap kar sakti hain).

Round us phrase se shuru hota hai jo position `l` se position `r` tak ke suron se banta hai. Dono baari-baari chalte hain, pehle Meera. Apni baari me player phrase ke **aage (shuru me) ek sur** jodta hai. Naya phrase `s` me kahin aana chahiye. Phir us player ko naye phrase ke count ke barabar points milte hain. Jab koi sur nahi jud sakta to round khatam. Jo sur jod sakta hai use jodna hi padta hai.

Har player chahta hai ki **apne points minus doosre ke points** jitna ho sake bada ho, aur dono perfect khelte hain.

**Har `q` rounds ke liye Meera ke points minus Kabir ke points ki final value nikalo.** Rounds independent hain.

Function `duelScores(s, rounds)` likho (Python aur C me: `duel_scores`) jo ye values return kare.
