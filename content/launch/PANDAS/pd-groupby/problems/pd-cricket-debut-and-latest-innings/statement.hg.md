**`first_and_last(df)` likho.** `df` me `player`, `date` (text, `DD-MM-YYYY`), `match_no` aur `runs` hain, aur rows date ke order me **nahi** hain. Columns `player`, `first`, `last` wala DataFrame return karo: har player ki sabse purani aur sabse nayi row ke `runs`. Har player ki ek row, naam badhte order me.

- Jiski date pehle hai wo row pehle. Same date par (ek din me do match), chhota `match_no` pehle.
- Batting na aaye to `runs` missing hota hai. Us row me missing ho to answer missing hi rahe; doosri row ke runs mat lo.

Jis player ki ek hi row hai, uske dono columns me same value hogi.
