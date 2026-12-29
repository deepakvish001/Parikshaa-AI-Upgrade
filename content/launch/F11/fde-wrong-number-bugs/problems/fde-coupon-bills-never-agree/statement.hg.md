`till_slip` ki galti dhoondo aur theek karo: wo tax, coupon aur gift card ke saath bakery ka bill banata hai.

**Customer ne kya dekha.** "Bina coupon ke hamara till aur accountant paise tak milte hain. Jaise hi coupon lagta hai, till accountant ki sheet se kuch rupaye zyada maangta hai."

**`till_slip(lines, coupon, card)` ko** accountant ke niyam **maanne chahiye**, poore paise mein.

1. Ek line ke maal ka daam `qty * price` hai. `price` bina tax ke hai.
2. Coupon maal ka daam kam karta hai. `coupon_off` batata hai kul kitna, aur `spread` is rakam ko lines mein unke maal ke hisaab se baant deta hai. **Dono sahi hain.**
3. Tax coupon ke baad wale daam par lagta hai. Bill ke har `rate` ke liye uski lines ka bacha hua jodo aur us jod ka `rate` percent lo, sabse paas ke paise tak, aadha upar jaata hai.
4. Customer ko maal dena hai, coupon ghatakar, tax jodkar.
5. Gift card paisa hai, kam daam nahi: isse tax nahi badalta. Usme `card` paise hain, aur jo dena hai usme se jitna ho sake wo deta hai.

**Ek dict return karo** jisme `lines` ho, `[item, goods, share]` ki list, coupon ke hisse ke saath; `tax`, bill ke har rate (text mein) se uske tax tak ka dict; `card`, gift card ne kitna diya; aur `to_pay`, customer ke liye kitna bacha.
