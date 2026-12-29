Agent ke steps paise aur time ke budget ke andar chalao, aur closing step ke liye hamesha kaafi bacha kar rakho.

Ek tour operator ke agent ne saare paise steps par kharch kar diye. Trip plan likhne ke liye kuch nahi bacha, aur visitor ko khaali page dikha.

**`run_steps(steps, desk, budget, deadline, closing)` likho.**

- `steps`: agent ke ideas, kaam ke hisaab se kram mein, har ek `{"name": ..., "most_paise": ..., "most_seconds": ...}`. Isme zyada se zyada itna kharcha aur time lag sakta hai.
- `desk.do(step)` step karta hai aur `{"paise": n}` lautata hai, yaani kitna kata. Bill nahi aaya to `{"paise": None}` lautata hai; tab step ka `most_paise` gino.
- `desk.now()`: visitor ke button dabaane se ab tak ke seconds.
- `desk.close()` plan likhta hai. Isme zyada se zyada `closing["most_paise"]` aur `closing["most_seconds"]` lagte hain.

Niyam:

1. Step tabhi karo jab **uske sabse zyada lagne par bhi uske baad closing aa jaaye**: paise mein (kul milakar zyada se zyada `budget` paise) aur time mein (`deadline` par ya usse pehle khatam). Theek barabar aana chalega.
2. Step na aaye to use chhod do aur agla dekho.
3. Ant mein `desk.close()` theek ek baar call karo, tab bhi jab uske liye paise ya time pehle hi kam hon.

`{"spent": paise for the steps, without the closing, "left_out": [...]}` **return karo**. `left_out` mein har chhode hue step ki ek entry hai, kram se: `{"name": ..., "for": [...]}`, jisme `"money"`, `"time"` ya isi kram mein dono hain.
