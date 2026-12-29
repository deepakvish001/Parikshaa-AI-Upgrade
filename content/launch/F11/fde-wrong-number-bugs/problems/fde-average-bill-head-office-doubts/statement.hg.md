Ek bakery chain ek number par khaas nazar rakhti hai: customer ek bill par kitna kharch karta hai. Tumhari screen ye har branch ke liye aur poori chain ke liye dikhati hai, un rows se jo branches roz bhejti hain.

**Customer ne kya dekha.** "Tumhari screen kehti hai ki is mahine chain ka average bill Rs 640 hai. Mera accountant saara paisa leta hai, saare bills se divide karta hai, aur Rs 212 aata hai. Hamne check kiya: tumhari har row hamari row jaisi hi hai." Airport wala kiosk, jahan log gift box lete hain, din mein gyarah bills banata hai. Station wali dukaan nau sau banati hai.

**`average_bill(days)` ko** aise kaam **karna chahiye**. `days` ka har element ek branch ka ek din hai: ek dict jisme `branch`, `bills` (kitne bills bane) aur `paise` (un par saara paisa) hai.

- Rows ke kisi bhi group ka average bill hai **uska saara paisa divide uske saare bills**, sabse paas ke paise tak, aadha upar jaata hai.
- Jis group mein ek bhi bill nahi, uska average nahi hota: `None`. Band din mein `bills` 0 aur `paise` 0 hota hai.
- Ek dict return karo jisme `branches` ho, yaani `days` ki har branch se uske saare dinon ke average tak ka dict, aur `chain`, saari rows ka average.

`half_up(x, d)` divide karke round karta hai, aur sahi hai.

Program chalta hai. **Galti dhoondo aur `average_bill` ko theek karo.** Tum `mean` ko bhi badal ya hata sakte ho.
