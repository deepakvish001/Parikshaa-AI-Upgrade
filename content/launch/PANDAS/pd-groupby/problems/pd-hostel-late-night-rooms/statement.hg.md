Hostel ke gate register mein likha hai ki har resident is mahine kitni baar late aaya. Warden ya to poora room office mein bulata hai, ya koi nahi.

Room tab bulaya jaata hai jab **dono** baatein sach hon:

- register mein us room ke kam se kam `2` residents hon;
- room ki saari late entries jod kar **kam se kam** `limit` hon.

**Function `rooms_to_call(df, limit)` likho.** `df` mein columns `student` (text), `room` (int) aur `late` (int) hain. Ek DataFrame return karo jisme bulaye gaye har room ki **saari** rows hon, **apne original order mein**, aur koi doosri row nahi.

Function ke aas paas ka program likha hua hai. Wo return ki har row ko `student room late` print karta hai, ya koi row na ho to sirf `none`.
