**Class `Window` likho**, `Window(int cash, Ledger ledger)` ke saath, window par hi `synchronized`, `wait` aur `notifyAll` se. Drawer mein shuru mein `c` rupaye hain, har customer thread apna amount milne tak rukta hai, aur van kabhi kabhi aur cash laati hai.

- `void withdraw(int id, int amount) throws InterruptedException` tab tak rukta hai jab tak customer `id` ko paisa mil sakta ho, drawer se `amount` nikaalta hai aur `ledger.paid(id)` call karta hai, sab window ko pakde hue.
- `void deposit(int x)` drawer mein `x` jodta hai.

**Kise paisa milta hai:** rukte hue customers mein se jinka amount cash se zyada nahi, unmein **sabse bada amount** wale ko. Barabari par jo pehle aaya. Jab tak kisi ko mil sakta hai, ye dohraata hai. Chhote amount wala customer use paar kar sakta hai jise abhi rukna hai. Ids aane ke order mein badhti hain.

Class ke aas paas ka program likha hua hai. Requests ke beech wo bina wajah har sote thread ko jaga sakta hai, jiski Java ijazat deta hai.
