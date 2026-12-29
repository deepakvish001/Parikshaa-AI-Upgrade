Model ke jawab ki sirf wo values rakho jo customer ne sach mein kahi, aur batao ki desk ko abhi kya poochna hai.

Ek customer ne travel desk ko likha: "Need a hotel in Goa for 2 nights". Model ne date khud bana di, aur desk ne us kamre ke paise de diye. Ab model ko har value ke saath `quote` bhi dena hai: customer ke wo words jinse value aayi.

**`keep_what_was_said(message, answer, required)` likho.**

- `message`: customer ka text.
- `answer`: dict; har field ka ek dict hai jisme `value` aur `quote` hain.
- `required`: un fields ki list jo booking ko chahiye.

Value **unknown** hai jab inme se koi ek baat sach ho:

- field `answer` mein nahi hai, ya uski `value` `None` hai;
- uski `value` in texts mein se ek hai: `""`, `"unknown"`, `"n/a"`, `"not given"`;
- uska `quote` `None` ya khaali hai, ya usme sirf white space hai;
- uska `quote` `message` mein nahi hai.

Texts milaane se pehle unhe ek jaisa banao: chhote aur bade akshar ek jaise hain, dono siron ke spaces aur nayi lines nahi gine jaate, aur beech mein kitne bhi saath hon, ek space maane jaate hain.

`0` aur `False` bhi aam values hain. Jo value rakhi jaati hai wo waisi hi rehti hai.

**Do keys wala dict return karo:**

- `request`: `answer` aur `required` ki har field, apni value ke saath, ya `None` jab wo unknown ho.
- `ask`: `required` ki wo fields jo unknown hain, `required` ke kram mein.
