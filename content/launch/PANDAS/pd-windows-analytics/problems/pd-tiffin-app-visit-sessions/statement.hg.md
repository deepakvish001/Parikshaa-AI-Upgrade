Ek tiffin app record karta hai ki users kya karte hain. Ek row batati hai ki user `user` ne minute `minute` par `action` kiya, jo `view`, `cart` ya `pay` hai. Rows **time se sorted nahi** hain. Ek user ke **same minute** wale events apni rows ke order mein hue.

Ek user ke events, time ke order mein, **visits** mein kaate jaate hain. Nayi visit user ke pehle event par shuru hoti hai, aur tab bhi

- jab user ke pichhle event se `gap` minutes se **zyada** ho gaye hon (theek `gap` minutes par wahi visit rehti hai), aur
- `pay` ke theek baad wale event par, chahe wo kitni bhi jaldi aaye.

Visit ki **length** uske aakhri event ka minute minus pehle event ka minute hai. Visit **paid** hai agar usme `pay` hai.

**`visit_summary(df, gap)` likho.** `df` mein columns `user`, `minute`, `action` hain. Har user ki ek row wala DataFrame return karo, **users alphabetical order mein**, columns `user`, `visits` (visits ki ginti), `paid` (paid visits ki ginti) aur `longest` (visit ki sabse badi length).
