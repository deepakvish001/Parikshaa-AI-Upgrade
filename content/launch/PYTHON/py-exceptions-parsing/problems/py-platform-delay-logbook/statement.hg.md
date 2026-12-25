Station master har train movement ki ek log line rakhta hai, jaise `09:15 12951 ARR 7`: time, train number, event aur delay ke minute.

**Function `summarise(lines)` likho.** Wo report ko strings ki list ke roop mein return karta hai. Line pehle lagne wale reason se **bad** hoti hai:

1. `words`: bilkul 4 words nahi;
2. `time`: do-do digits wala `HH:MM` nahi, ghante `00`-`23`, minute `00`-`59`;
3. `train`: bilkul 5 digits nahi;
4. `event`: `ARR` ya `DEP` nahi;
5. `delay`: sirf digits se nahi bana;
6. `order`: uska time aakhri **good** line ke time se pehle ka hai.

Baaki har line good hai. Report mein is order mein:

- `good G bad B`;
- jo reason aaya, upar wali list ke order mein, `REASON COUNT`;
- har train jiski good line hai, badhte train number mein, `TRAIN COUNT TOTAL WORST`: uski good lines, unke delay ka sum aur sabse bada delay.
