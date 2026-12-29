Register ki ek row saaf karo: missing values ko `None` banao, par jo nishaan asli jawab hain unhe rakho.

Dawa dukaanon ki ek chain kaagaz ke registers ek system mein utaar rahi hai. "Mujhe pata nahi" ke liye logon ne dash, `NA`, `nil` ya zero likha. Pehle import ne sab khaali kar diye, un patients ka jawab bhi jinhe **koi allergy nahi** hai.

**`clean_row(row, kinds)` likho.** `kinds` har column ka kind batata hai: `text`, `count`, `amount` ya `answer`. In nishaanon mein bade letters aur dono siron ke spaces se kabhi fark nahi padta:

1. Har column mein missing: `null`, khaali text, `-`, `--`, `na`, `n/a`, text `null`, aur wo column jo row mein hai hi nahi.
2. `nil` aur `none`: `answer` column mein text `none` rakho, `count` column mein number `0`. `text` aur `amount` columns mein ye missing hain.
3. Zero (number `0`, ya text `0`, `0.0` ya `0.00`) `amount` column mein missing hai. Baaki kinds mein wo baaki values jaisi ek value hai.
4. Baaki har value rehti hai. Text ke dono siron ke spaces hat jaate hain.

**Ek dict return karo jisme theek `kinds` wale columns hon.** Missing value `None` hai.
