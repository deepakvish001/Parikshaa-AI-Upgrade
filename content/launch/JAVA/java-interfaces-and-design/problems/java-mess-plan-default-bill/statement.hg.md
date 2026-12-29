`n` hostel mess students ke liye interface `MessPlan` likho, ek meal ke `rate` rupees.

- `int meals()` bina body.
- `default int bill(int rate)` har meal ka charge leta hai, par `10` meals se kam ka kabhi nahi.
- `static int total(MessPlan[] plans, int rate)` saare plans ke bills ka sum deta hai.

Classes likhi hui hain. `Regular` tumhara `bill` use karta hai. `Scholar` ka apna `bill` hai: `meals * rate` ka aadha, neeche round, koi minimum nahi. Program har bill aur phir `MessPlan.total(plans, rate)` print karta hai.
