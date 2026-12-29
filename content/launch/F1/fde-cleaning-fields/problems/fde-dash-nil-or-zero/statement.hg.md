Dawa dukaanon ki ek chain apne kaagaz ke registers ek system mein utaar rahi hai. Register bharne wale ke paas "mujhe pata nahi" ka koi khaana nahi tha, isliye usne dash, `NA`, `nil` ya zero likh diya. Pehle import ne in sabko khaali field bana diya. Agli subah ek pharmacist ka phone aaya: "Chaalis patients ne humein bataya tha ki unhe **koi allergy nahi** hai. Tumhari screen kehti hai ki humne poocha hi nahi."

**`clean_row(row, kinds)` likho.** `kinds` har column ka kind batata hai: `text`, `count`, `amount` ya `answer`. Ek dict return karo jisme theek `kinds` wale columns hon. Missing value `None` ban jaati hai. In nishaanon mein bade letters aur dono siron ke spaces se kabhi fark nahi padta:

1. Har column mein `null`, khaali text, `-`, `--`, `na`, `n/a` aur text `null` missing hain. Jo column row mein hai hi nahi, wo bhi missing hai.
2. `nil` aur `none` kind par nirbhar hain. `answer` column mein ye patient ka jawab hain: text `none` rakho. `count` column mein inka matlab number `0` hai. `text` aur `amount` columns mein ye missing hain.
3. Zero yaani number `0` ya text `0`, `0.0` ya `0.00`. `amount` column (daam, bill) mein asli zero koi nahi likhta, isliye wo missing hai. Baaki kinds mein zero bhi baaki values jaisi ek value hai.
4. Baaki har value rehti hai. Text ke dono siron ke spaces hat jaate hain.
