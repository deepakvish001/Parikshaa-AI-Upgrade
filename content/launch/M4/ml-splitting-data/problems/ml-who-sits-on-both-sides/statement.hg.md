Ek poore ho chuke run se pata karo ki model un students par kitna achha hai jinhe usne **kabhi nahi dekha**. Ek student ke kai monthly records hain, isliye kuch students train aur test dono piles mein hain. Model **mess plan** (0 se 9) guess karta hai.

- Test record **familiar** hai agar uske student ka train pile mein kam se kam ek record ho. Baaki saare test records **new** hain.
- Records ke group ki accuracy hai

$$\text{accuracy} = \frac{\text{records guessed right}}{\text{records in the group}}$$

**`read_run(train_ids, test_ids, truth, guess)` likho.** Pehle do 1-D arrays hain jinme har record ka student number hai; `truth` aur `guess` test records ke hain, `test_ids` ke kram mein. **Chaar cheezein return karo:**

1. familiar test **records** ki ginti;
2. saare test records par accuracy;
3. new test records par accuracy, koi na ho to `-1.0`;
4. dono piles mein maujood students ka 1-D array, har ek ek baar, badhte kram mein.

Inputs mat badalna.
