**`Order` class likho**, taaki order copy ho sake aur copy apne raste chale.

`Line` class di hui hai. Wo ek simple object hai jiske teen khule fields hain: `item`, `price` aur `quantity`.

`Order()` bina line ke shuru hota hai. Lines usi kram mein rehti hain jisme unke item aaye.

- `addItem(item, price, quantity)`: end mein ek line jodta hai. Agar order mein is item ki line pehle se hai, to `quantity` usi line mein jud jaati hai, aur **uska purana price rehta hai**.
- `setQuantity(item, quantity)`: us line ki quantity set karta hai aur true return karta hai. Quantity `0` line ko hata deti hai. Aisi line na ho to false return hota hai.
- `total()`: saari lines par `price` × `quantity` ka jod.
- `lines()`: `Line` objects ki list return karta hai. List aur uski lines **call karne wale ki hain**: wo unke saath kuch bhi kare, order nahi badalta.
- `copy()`: naya `Order` return karta hai, wahi lines, usi kram mein. Uske baad ek par kiya kuch bhi doosre mein nahi dikhta, dono taraf se.

Program ek saath kai orders rakhta hai. Uske paas ek badtameez helper bhi hai jo `lines()` leta hai, har quantity par `0` likh deta hai aur list khaali kar deta hai.

Python mein methods ke naam `add_item` aur `set_quantity` hain.
