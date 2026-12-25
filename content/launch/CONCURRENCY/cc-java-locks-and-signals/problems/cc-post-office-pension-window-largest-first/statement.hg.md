Post office ki ek window pension deti hai. Uske drawer mein shuru mein `c` rupaye hain. Har customer ek amount maangta hai aur tab tak rukta hai jab tak paisa mil na sake. Kabhi kabhi van aur cash laati hai.

**Class `Window` likho**, `Window(int cash, Ledger ledger)` ke saath, window par hi `synchronized`, `wait` aur `notifyAll` use karke.

- `void withdraw(int id, int amount) throws InterruptedException` tab tak rukta hai jab tak customer `id` ko paisa mil sakta ho, drawer se `amount` nikaalta hai aur `ledger.paid(id)` call karta hai, sab window ko pakde hue.
- `void deposit(int x)` drawer mein `x` jodta hai.

**Kise paisa milta hai:** rukte hue customers mein se jinka amount cash se zyada nahi, unmein **sabse bada amount** wale ko. Barabari par jo pehle aaya. Jab tak kisi ko mil sakta hai, ye dohraata hai. Chhote amount wala customer use paar kar sakta hai jise abhi rukna hai. Ids aane ke order mein badhti hain.

Class ke aas paas ka program likha hua hai. Requests ke beech wo bina wajah har sote thread ko jaga sakta hai, jiski Java ijazat deta hai.
