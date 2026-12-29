Har question ka jawab saste ya strong model se lo, aur topic dar topic seekho ki kis se shuru karna hai.

Tuition company ka sasta model class 6 ke arithmetic ke zyadatar sawaal kar leta hai, geometry ka shayad hi koi proof. Strong wala kai guna mehenga hai, aur pehle se koi nahi jaanta ki sasta kahan chalta hai.

**`solve_all(questions, cheap, strong, check, cheap_cost, strong_cost, trial)` likho.** Har question ek dict hai jisme `id` aur `topic` hain. Unhe kram se lo. Teen functions diye gaye hain:

- `cheap(question)` aur `strong(question)` ek call karte hain aur jawab text mein dete hain, ya `None`. Ek call `cheap_cost` ya `strong_cost` paise ki hai, jawab mile ya na mile.
- `check(question, answer)` `True` ya `False` deta hai. Iska koi kharcha nahi, aur `None` ke liye ye `False` hai.

Har question ke liye:

1. Topic ka record dekho: is topic ke kitne questions sasta model ab tak try kar chuka hai, aur unme se kitne jawab check mein paas hue.
2. `trial` se kam tries hon to saste model se shuru karo.
3. Uske baad paas hue jawabon ka hissa hi ye chance hai ki sasta model abhi sahi karega. Usse tabhi shuru karo jab uska **expected kharcha seedha strong model par jaane se kam** ho. Barabar ho to seedha strong par jao.
4. Saste model ka jawab check mein fail ho to strong model se bhi poocho. Uska jawab bhi check hota hai. Wo fail ho to question teacher ke paas jaata hai.

**Ek list return karo, har question ke liye ek dict**, kram se: `id`, `by` (`"cheap"`, `"strong"` ya `"teacher"`) aur `answer`, jo teacher ke liye `None` hai.
