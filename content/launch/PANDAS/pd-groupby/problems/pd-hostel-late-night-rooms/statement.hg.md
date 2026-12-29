**Function `rooms_to_call(df, limit)` likho.** `df` me columns `student` (text), `room` (int) aur `late` (int, is mahine ki late entries) hain. Bulaye gaye har room ki **saari** rows wala DataFrame return karo, **apne original order me**, aur koi doosri row nahi.

Room tab bulaya jaata hai jab **dono** sach hon:

- table me us room ke kam se kam `2` residents hon;
- room ki saari late entries jod kar **kam se kam** `limit` hon.

Function ke aas paas ka program likha hua hai. Wo har row ko `student room late` print karta hai, ya koi row na ho to sirf `none`.
