**Function `counter_summary(orders)` likho.** `orders` ek DataFrame hai jisme columns `counter` (text), `qty` aur `price` (integers) hain: har order slip par counter, plates ki ginti aur ek plate ka daam. Ek DataFrame return karo jisme har counter ki ek row ho aur ye columns hon:

- `counter`: naam, ek ordinary column ki tarah;
- `slips`: counter ki kitni order slips hain;
- `plates`: usne kul kitni plates di;
- `rupees`: kul kitna paisa liya, jahan ek slip `qty` guna `price` hai;
- `biggest`: ek slip par sabse zyada plates.

Rows `counter` ke alphabetical order me hon. Program cases padhta hai, har case par tumhara function call karta hai aur table print karta hai.
