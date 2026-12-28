Varanasi ke ek hostel ne ek program train kiya jo ek mahine ke record se student ka **mess plan** (0 se 9 tak ka number) guess karta hai. Ek student ke kai mahine ke records hain. Records ek ek karke train pile aur test pile mein baante gaye, isliye kuch students dono mein ho sakte hain. Aise student ka plan program seedha yaad rakh sakta hai.

Tumhe ek poore run ke numbers milte hain. Pata karo ki program un students par kitna achha hai jinhe usne **kabhi nahi dekha**.

- Test record **familiar** hai agar uske student ka train pile mein kam se kam ek record hai. Baaki saare test records **new** hain.
- Records ke group ki accuracy wo hissa hai jahan guess asli plan ke barabar hai:

$$\text{accuracy} = \frac{\text{records guessed right}}{\text{records in the group}}$$

**`read_run(train_ids, test_ids, truth, guess)` likho.** Pehle do 1-D arrays hain jinmein har record ka student number hai; `truth` aur `guess` test records ke hain, `test_ids` ke hi kram mein. Chaar cheezein return karo:

1. familiar test **records** ki ginti;
2. saare test records par accuracy;
3. new test records par accuracy, ya `-1.0` agar ek bhi nahi hai;
4. un students ka 1-D array jo dono piles mein hain, har ek sirf ek baar, badhte kram mein.

Inputs ko mat badalna. Function ke aas paas ka program runs padhta hai aur result print karta hai.
