`average_bill` ki galti dhoondo aur theek karo: wo poori bakery chain ka average bill galat dikhata hai.

**Customer ne kya dekha.** "Tumhari screen Rs 640 kehti hai. Mera accountant saara paisa saare bills se divide karta hai aur Rs 212 aata hai. Phir bhi tumhari har row hamari jaisi hi hai." Airport ka kiosk din mein gyarah bills banata hai, station wali dukaan nau sau.

**`average_bill(days)` ko** aise kaam **karna chahiye**. `days` ka har element ek branch ka ek din hai: ek dict jisme `branch`, `bills` (kitne) aur `paise` (un par saara paisa) hai.

- Rows ke kisi bhi group ka average hai **uska saara paisa divide uske saare bills**, sabse paas ke paise tak, aadha upar jaata hai.
- Jis group mein ek bhi bill nahi uska average `None` hai. Band din mein `bills` 0 aur `paise` 0 hota hai.

**Ek dict return karo** jisme `branches` ho, yaani `days` ki har branch se uske saare dinon ke average tak ka dict, aur `chain`, saari rows ka average.

`half_up(x, d)` divide karke round karta hai, aur sahi hai. Tum `mean` ko bhi badal ya hata sakte ho.
