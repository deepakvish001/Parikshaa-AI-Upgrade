Ek bakery chain bread, bun aur cake bechti hai, aur tax rate item par depend karta hai. Kabhi customer ke paas coupon hota hai. Kabhi customer ek hissa gift card se deta hai.

**Customer ne kya dekha.** "Bina coupon wale din hamara till aur hamara accountant paise tak milte hain. Jaise hi coupon lagta hai, till accountant ki sheet se kuch rupaye zyada maangta hai. Purane customers ab apni slip check karne lage hain."

**`till_slip(lines, coupon, card)` ko** accountant ke niyam **maanne chahiye**, poore paise mein.

1. Ek line ke maal ka daam `qty * price` hai. `price` bina tax ke hai.
2. Coupon maal ka daam kam karta hai. `coupon_off` batata hai kul kitna, aur `spread` is rakam ko lines mein unke maal ke hisaab se baant deta hai. **Dono sahi hain.**
3. Tax us daam par lagta hai jo coupon ke baad customer ko maal ka padta hai. Bill ke har `rate` ke liye uski lines ka bacha hua jodo aur us jod ka `rate` percent lo, sabse paas ke paise tak, aadha upar jaata hai.
4. Customer ko maal dena hai, coupon ghatakar, tax jodkar.
5. Gift card paisa hai, kam daam nahi. Usme `card` paise hain aur jo dena hai usme se jitna ho sake wo deta hai. Isse tax nahi badalta.

Ek dict return karo jisme `lines` ho, `[item, goods, share]` ki list (item, maal ka daam, coupon ka hissa); `tax`, bill ke har rate (text mein) se uske tax tak ka dict; `card`, gift card ne kitna diya; aur `to_pay`, customer ke liye kitna bacha.

Program chalta hai. **Galti dhoondo aur `till_slip` ko theek karo.**
