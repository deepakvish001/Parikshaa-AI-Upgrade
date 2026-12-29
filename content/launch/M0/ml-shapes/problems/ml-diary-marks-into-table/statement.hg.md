Marks ki ek lambi line ko `(subjects, children)` shape ki table me badlo: **har subject ki ek row** aur **har bachche ka ek column**.

Line **bachcha dar bachcha** chalti hai: pehle bachche 0 ke saare marks, phir bachche 1 ke, aur aise hi, har ek me subjects usi order me.

2 subjects ho to `50 60 70 80` ka matlab: bachche 0 ko 50 aur 60, bachche 1 ko 70 aur 80:

| | child 0 | child 1 |
|---|---|---|
| subject 0 | 50 | 70 |
| subject 1 | 60 | 80 |

**`diary_to_table(marks, subjects)` likho.** `marks` shape `(n,)` ka 1-D array hai aur `subjects` subjects ki ginti. Bachchon ki ginti nahi di, par `n` hamesha `subjects` ka multiple hai.

**Table return karo.** Aas paas ka program cases padhta hai aur results print karta hai.
