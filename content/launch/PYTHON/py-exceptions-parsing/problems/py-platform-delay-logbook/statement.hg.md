`09:15 12951 ARR 7` (time, train number, event, delay ke minute) jaisi train log lines padho aur report banao.

**Function `summarise(lines)` likho.** **Wo report return karta hai** strings ki list ke roop me. Line pehle lagne wale reason se **bad** hoti hai:

1. `words`: bilkul 4 words nahi;
2. `time`: do-do digits wala `HH:MM` nahi, ghante `00`-`23`, minute `00`-`59`;
3. `train`: bilkul 5 digits nahi;
4. `event`: `ARR` ya `DEP` nahi;
5. `delay`: sirf digits se nahi bana;
6. `order`: uska time aakhri **good** line ke time se pehle ka hai.

Baaki har line good hai. Report me is order me:

- `good G bad B`;
- jo reason aaya, upar wali list ke order me, `REASON COUNT`;
- har train jiski good line hai, badhte train number me, `TRAIN COUNT TOTAL WORST`: uski good lines, unke delay ka sum aur sabse bada delay.
