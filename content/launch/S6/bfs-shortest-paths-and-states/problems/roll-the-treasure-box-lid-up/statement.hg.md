**Sabse kam rolls batao jisse `S` se shuru hua cube dibba `T` par lid upar ke saath khada ho.** Agar ye ho hi nahi sakta, to jawab `-1` hai.

- Floor me `r` rows aur `c` columns hain. Dibba ek square bharta hai. Uske chhe faces me se ek khula **lid** hai, jo shuru me upar hai.
- Use sirf edge par palat kar agle square par upar, neeche, left ya right ludhka sakte ho.
- Har roll me wo ghoomta hai. Lid upar ho aur right roll karo, to lid right ki taraf hota hai. Dobara right roll karne par zameen ki taraf ho jaata. Uski jagah left roll karo to wapas upar aa jaata hai.
- Floor ke upar ya neeche wale kinare ki taraf wala lid left ya right roll me wahin rehta hai. Left ya right side wala lid upar ya neeche roll me wahin rehta hai.
- **Lid kabhi zameen ki taraf nahi hona chahiye.** Walls `#` aur floor ke bahar nahi ja sakte.

`fewestRolls(floor)` likho (Python aur C me: `fewest_rolls`) jo ye number lautaye.
