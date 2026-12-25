Students subah school ki canteen se tiffin order karte hain. Har order mein standard `std` (1 se 12), `section` (capital letter), `snack` aur `plates` ki ginti hoti hai. Cook har section aur snack ka ek box pack karta hai.

**Function `kitchen_list(orders)` likho.** `orders` ek DataFrame hai jisme columns `std` (integer), `section` (text), `snack` (text) aur `plates` (integer) hain. Ek DataFrame return karo jisme columns `std`, `section`, `snack`, `plates` hon, sab ordinary columns, aur standard, section aur snack ke har order hue combination ki ek row ho. `plates` us combination ka total hai.

`std` ko number ki tarah sort karo, phir `section`, phir `snack` alphabetical. Program cases padhta hai, tumhara function call karta hai aur rows print karta hai.
