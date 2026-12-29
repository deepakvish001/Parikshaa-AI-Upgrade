Ek customer ne travel desk ko likha: "Need a hotel in Goa for 2 nights". Model ne date bhi bhar di, aur desk ne us din ke kamre ke paise de diye jo kisi ne maanga hi nahi tha. Ab model ko har value ke saath `quote` bhi dena hai: customer ke wo words jinse value aayi. Jis value ke aise words nahi hain wo andaaza hai, aur desk poochna behtar samajhta hai.

**`keep_what_was_said(message, answer, required)` likho.** `message` customer ka text hai. `answer` dict hai: har field ka ek dict hai jisme `value` aur `quote` hain. `required` un fields ki list hai jo booking ko chahiye.

Texts milaane se pehle unhe ek jaisa banao: chhote aur bade akshar ek jaise hain, dono siron ke spaces aur nayi lines nahi gine jaate, aur beech mein kitne bhi saath hon, ek space maane jaate hain.

Do keys wala dict return karo:

- `request`: `answer` ki har field aur `required` ki har field, apni value ke saath, ya `None` jab wo unknown ho.
- `ask`: `required` ki wo fields jo unknown hain, `required` ke kram mein.

Value **unknown** hai jab inme se koi ek baat sach ho:

- field `answer` mein nahi hai, ya uski `value` `None` hai;
- uski `value` in texts mein se ek hai: `""`, `"unknown"`, `"n/a"`, `"not given"`;
- uska `quote` `None` hai, ya khaali hai;
- uska `quote` `message` mein nahi hai.

`0` aur `False` bhi aam values hain. Jo value rakhi jaati hai wo waisi hi rehti hai.
