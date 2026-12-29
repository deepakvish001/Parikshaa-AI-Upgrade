Tuition company ke paas do models hain. Sasta wala class 6 ke arithmetic ke zyadatar sawaal kar leta hai aur geometry ka shayad hi koi proof. Strong wala kai guna mehenga hai. Founder kehte hain, "Sasta wahan use karo jahan wo chalta hai, par pehle se koi nahi bata sakta ki wo kahan hai." Isliye tumhara code chalte chalte khud pata karta hai, har topic ke liye.

**`solve_all(questions, cheap, strong, check, cheap_cost, strong_cost, trial)` likho.** Har question ek dict hai jisme `id` aur `topic` hain. Unhe kram se lo. Teen functions tumhe diye gaye hain:

- `cheap(question)` aur `strong(question)` ek call karte hain aur jawab text mein dete hain, ya `None` jab model ne kuch nahi diya. Ek call `cheap_cost` ya `strong_cost` paise ki hai, jawab mile ya na mile.
- `check(question, answer)` jawab ko sawaal mein wapas rakhkar `True` ya `False` deta hai. Iska koi kharcha nahi, aur `None` ke liye ye `False` hai.

Har question ke liye pehle tay karo ki **kis model se shuru karna hai**, topic ke record se: is topic ke kitne questions sasta model ab tak try kar chuka hai, aur unme se kitne jawab check mein paas hue.

- Is topic mein `trial` se kam tries hon to saste model se shuru karo: abhi tumhe kaafi pata nahi hai.
- Uske baad topic ke paas hue jawabon ka hissa hi ye chance hai ki sasta model abhi sahi karega. Usse tabhi shuru karo jab uska **expected kharcha seedha strong model par jaane se kam** ho. Dono ka expected kharcha barabar ho to seedha strong par jao.

Saste model ka jawab check mein fail ho to strong model se bhi poocho. Strong model ka jawab bhi check hota hai, aur wo fail ho to question teacher ke paas jaata hai.

Ek list return karo, har question ke liye ek dict, kram se: `id`, `by` (`"cheap"`, `"strong"` ya `"teacher"`) aur `answer`, jo teacher ke liye `None` hai.
