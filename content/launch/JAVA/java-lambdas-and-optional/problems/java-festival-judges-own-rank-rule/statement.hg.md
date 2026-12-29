Functional interface `Judge` aur class `Stage` likho, jo stage ka leading act rakhe. Har act ko `cheer` score, `minutes` mein length aur `crew` size milta hai; rule mein do acts barabar hon to pehle wala aage rahta hai.

`Judge`:
- abstract `int rank(Act a, Act b)`: `a` aage ho to negative, `b` ho to positive, faisla na ho to `0`;
- `static Judge higher(ToIntFunction<Act> key)`: badi key aage;
- `default Judge flipped()`: ulta rule;
- `default Judge thenBy(Judge next)`: yeh rule, aur `next` sirf jab yeh `0` de.

`Stage`: constructor `Stage(Judge judge)` aur `Act perform(Act a)`, jo `a` ke baad leading act lautata hai.

`Act(int no, int cheer, int minutes, int crew)` aur baaki likha hua hai; program tumhare methods aur apne lambda se ek judge banata hai, aur har act ke baad leader print karta hai.
