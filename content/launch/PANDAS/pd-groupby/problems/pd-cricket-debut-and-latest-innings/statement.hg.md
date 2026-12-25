Ek cricket league har us baar ki ek row rakhti hai jab player kisi match ke liye chuna gaya. Rows date ke order mein **nahi** hain.

Har row mein `player`, `date` (text, `DD-MM-YYYY`), `match_no` aur `runs` hain. Jab player ki batting nahi aayi, tab `runs` missing hota hai.

**`first_and_last(df)` likho.** Columns `player`, `first`, `last` wala DataFrame return karo: har player ke liye uski sabse purani aur sabse nayi row ke `runs`. Har player ki ek row, naam badhte order mein.

- Pehle wali row wo hai jiski date pehle hai. Same date par (ek din mein do match), chhota `match_no` pehle hai.
- Agar us row mein `runs` missing hai, to answer missing hi rahega. Doosri row ke runs mat lo.

Jis player ki ek hi row hai, uske dono columns mein same value hogi.
