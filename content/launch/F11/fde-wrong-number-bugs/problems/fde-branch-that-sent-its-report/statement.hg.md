Ek bakery chain ki kai branches hain. Har raat har branch ek number bhejti hai: din ki bikri, paise mein. Subah tak maalik ko ek sheet chahiye: kisne bheja, kisne nahi, aur din kaisa raha.

**Customer ne kya dekha.** Civil Lines branch mein din bhar bijli nahi thi, kuch nahi bika, aur usne report mein yahi bataya. Phir bhi sheet use "nahi bheja" mein dikhati hai, aur teen logon ne branch ko phone karke poocha. Usi din sheet ka average bhi zyada hi achha lag raha tha.

**`morning_sheet(branches, reports)` ko** aise kaam **karna chahiye**. `branches` saari branches ki list hai. `reports` mein reports usi kram mein hain jis mein aayi, har ek dict jisme `branch` aur `sold` hai.

- `sold` paise ka poora number hai. Ye `None` hota hai jab branch ne form khola aur khaali bhej diya: aisi report kuch nahi kehti aur kuch nahi badalti.
- Branch apni galti sudhaar sakti hai. Uska **aakhri number** gina jaata hai.
- Ek dict return karo jisme ho:
  - `sent`: jin branches ne number bheja hai, `branches` ke kram mein;
  - `waiting`: baaki sab, usi kram mein;
  - `total`: gine gaye numbers ka jod;
  - `average`: `total` ko `sent` ki branches ki ginti se divide karo, sabse paas ke paise tak, aadha upar jaata hai. Kisi ne na bheja ho to `None`;
  - `lowest`: `sent` mein sabse chhote number wali branch, barabar hon to `branches` mein pehle aane wali. Kisi ne na bheja ho to `None`.

Program chalta hai. **Galti dhoondo aur `morning_sheet` ko theek karo.**
