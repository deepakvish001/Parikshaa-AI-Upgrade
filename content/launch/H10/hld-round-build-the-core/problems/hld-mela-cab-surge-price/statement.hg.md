**Ek class `Surge` likho jo ek town ke har area me cab company ka daam tay karti hai, normal kiraye ke percent me (100 normal hai).**

Program ek `Surge(window, hold, step, cap, near)` banata hai. `near` har area se uske padosi areas ki list ka dict hai. Samay poore seconds me hai; `now` kabhi peeche nahi jaata. Saare numbers poore hain; floats mat lo.

**`ping(now, at, cab, area)`**: khaali cab `cab` samay `at` par `area` me thi; `area` `None` hota hai jab wo khaali nahi thi. Pings der se aur kisi bhi kram me aa sakte hain (`at` zyada se zyada `now` hai). Har cab ka sirf ek ping maayne rakhta hai: jiska `at` sabse bada hai; barabar ho to jo aakhir me pahuncha.

**`ask(now, area, rider)`**: rider daam dekhta hai. Percent lautao.

- Agar is rider ko is area me samay `t` par promise diya gaya tha aur `now < t + hold` hai, to wahi promised percent phir lautao. Dobara poochne se promise ka ant aage nahi badhta.
- Warna area ka abhi ka daam lautao. Ye naya promise hai, `now` par diya hua.

**`tick(now)`**: saare areas ke naye daam nikalo, aur unhe area se percent ke dict me lautao. Daam sirf yahan badalte hain; har area 100 se shuru karta hai. Samay `x` **fresh** hai agar `x > now - window`.

1. Area ke **riders** wo alag-alag riders hain jinka is area me aakhri `ask` fresh hai. Iske liye har `ask` ginta hai, promise se jawab paane wala bhi. Ek rider kai areas me gina ja sakta hai.
2. Area ki **cabs** wo hain jinka maayne rakhne wala ping fresh hai aur is area ka naam leta hai.
3. **Demand** = (2 × area ke apne riders) + uske saare padosiyon ke riders. **Supply** cabs se isi tarah banti hai.
4. **Target** 100 hai agar demand zyada se zyada supply jitni hai. Warna supply 0 ho to `cap`, aur nahi to `cap` aur neeche round kiye `100 × demand / supply` me se chhota.
5. Daam target ki taraf badhta ya ghatta hai: dono ke fark ka aadha, upar round kiya hua, par zyada se zyada `step`. Jaise daam 120 aur target 145 ho to daam 13 badh kar 133 hota hai, agar `step` itna hone de.

**Java, C++ aur JavaScript me.**

- Cab ka `area` `None` ho to tumhe `null` (Java, JavaScript) ya `nullopt` (C++, jahan `area` ek `optional<string>` hai) milta hai.
- Java: `near` ek `Map` hai, jisme area se naamon ki `List` milti hai, aur `tick` jo `Map` lautata hai usme area se percent milta hai. C++: dono jagah `map` hai, aur `near` me naamon ka `vector`.
- JavaScript: `near` ek object hai, `near[area]` ek array. `tick` ek object lautata hai, jaise `{ ghat: 140, mela: 140 }`.
