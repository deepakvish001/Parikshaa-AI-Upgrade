Khazane ka ek bhaari dibba ek cube hai jo `r` rows aur `c` columns wale floor ka ek square bharta hai. Uske chhe faces me se ek khula **lid** hai. Dibba `S` par lid upar ki taraf rakhkar shuru hota hai.

Tum use sirf edge par palat kar agle square par upar, neeche, left ya right ludhka sakte ho. Har roll me wo ghoomta hai. Jaise, lid upar ho aur tum right roll karo, to lid ab right ki taraf hai. Dobara right roll karne par lid zameen ki taraf ho jaati. Uski jagah left roll karo to lid wapas upar aa jaati hai. Jo lid floor ke upar wale ya neeche wale kinare ki taraf hai, wo left ya right roll karne par wahin rehta hai. Waise hi left ya right side wala lid, upar ya neeche roll karne par wahin rehta hai.

**Lid kabhi zameen ki taraf nahi hona chahiye.** Walls `#` aur floor ke bahar nahi ja sakte. **Sabse kam rolls batao jisse dibba `T` par lid upar ke saath khada ho.** Agar ye ho hi nahi sakta, to jawab `-1` hai.

Function `fewestRolls(floor)` likho (Python aur C me: `fewest_rolls`) jo ye number lautaye.
