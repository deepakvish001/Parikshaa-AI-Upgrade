`morning_sheet` ki galti dhoondo aur theek karo: wo dikhata hai ki kin bakery branches ne din ki bikri bheji aur kinne nahi.

**Customer ne kya dekha.** Civil Lines branch mein bijli nahi thi, kuch nahi bika, aur usne report mein yahi bataya. Phir bhi sheet use "nahi bheja" mein dikhati hai. Usi din average bhi zyada hi achha tha.

**`morning_sheet(branches, reports)` ko** aise kaam **karna chahiye**. `branches` saari branches ki list hai. `reports` mein `branch` aur `sold` wale dicts hain, jis kram mein aaye.

- `sold` paise ka poora number hai. Branch khaali form bheje to ye `None` hota hai: aisi report kuch nahi badalti.
- Branch apni galti sudhaar sakti hai. Uska **aakhri number** gina jaata hai.

**Ek dict return karo:**

- `sent`: jin branches ne number bheja hai, `branches` ke kram mein;
- `waiting`: baaki sab, usi kram mein;
- `total`: gine gaye numbers ka jod;
- `average`: `total` divide `sent` ki branches ki ginti, sabse paas ke paise tak, aadha upar jaata hai;
- `lowest`: `sent` mein sabse chhote number wali branch; barabar hon to `branches` mein pehle wali.

Kisi ne na bheja ho to `average` aur `lowest` `None` hain.
