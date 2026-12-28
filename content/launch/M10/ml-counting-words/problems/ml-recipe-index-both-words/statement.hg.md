Ek recipe site par aise sawaal aate hain: "jeera aur haldi ho, par lahsun na ho". Badi site par har sawaal ke liye har recipe padhna bekaar ki mehnat hai, isliye site har word ki ek list rakhti hai: jin recipes mein wo word hai unke numbers, badhte kram mein, **har recipe ek hi baar**, chahe word usme kai baar aaya ho.

Ek sawaal mein kuch **needed** words hote hain aur zyada se zyada ek **banned** word. Jawab aise banta hai:

1. Alag alag needed words lo (do baar poocha gaya word ek hi baar gina jaata hai). Unhe unki list ki lambai ke kram mein rakho, sabse chhoti pehle. Lambai barabar ho to chhota word number pehle.
2. Pehle word ki list se shuru karo. Har agle word ke liye, ab tak bachi har recipe ko us word ki list mein dekho, aur sirf wahi rakho jo wahan hain. **Har dekhi gayi recipe ka kharch ek look hai.**
3. Ant mein wo recipes hatao jinme banned word hai. Iska koi look nahi lagta.

**`search_recipes(recipes, n_words, questions)` likho.** `recipes` 1-D whole-number arrays ki list hai: `recipes[d]` mein recipe `d` ke word numbers hain, 0 se `n_words - 1` tak, aur ye khaali bhi ho sakta hai. `questions` jodon `(need, ban)` ki list hai: kam se kam ek word number wala 1-D array, aur ek word number, ya ban na ho to `-1`. Har sawaal ke liye ek joda `(found, looks)` wali list return karo: recipe numbers badhte kram mein, aur looks ki ginti.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
