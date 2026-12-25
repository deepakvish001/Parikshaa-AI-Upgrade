Ek mithai dukaan mein kai counters hain. Bill ki har line batati hai ki kis counter ne kaunsi mithai ke kitne dabbe beche. Maalik ko ek board chahiye: har counter ki ek row, **menu** ki har mithai ka ek column, aur har cell mein kul dabbe.

**`sales_board(bills, menu)` likho.** `bills` ek DataFrame hai jisme columns `counter`, `sweet` aur `boxes` hain. `menu` mithai ke names ki list hai. Ek DataFrame return karo jiske index mein wo counters hon jinka koi bill hai, alphabetical order mein, aur columns theek `menu` ki mithaiyan hon, **`menu` ke order mein**.

Jis cell mein koi bikri nahi, usme `0` hota hai. Jo mithai kisi ne nahi bechi, uska column phir bhi rehta hai.
