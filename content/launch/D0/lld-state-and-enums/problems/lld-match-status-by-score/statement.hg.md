**Hockey tournament ke liye `Match` class likho**: score tay karta hai ki match agle kis status mein ja sakta hai.

`Status` enum diya hua hai, is kram mein: `SCHEDULED`, `PLAYING`, `EXTRA_TIME`, `SHOOTOUT`, `FINISHED`, `ABANDONED`.

`Match(home, away, knockout)`: do teams ke naam, aur true jab match mein winner zaroori ho. Ye `SCHEDULED` se shuru hota hai.

Allowed moves:

- `SCHEDULED` se `PLAYING`
- `PLAYING` se `EXTRA_TIME`: knockout ho aur goals barabar hon
- `PLAYING` se `FINISHED`: knockout na ho, ya goals barabar na hon
- `EXTRA_TIME` se `SHOOTOUT`: goals barabar hon
- `EXTRA_TIME` se `FINISHED`: goals barabar na hon
- `SHOOTOUT` se `FINISHED`: shootout ke goals barabar na hon
- `ABANDONED` tak, `FINISHED` aur `ABANDONED` ko chhodkar har status se

Methods:

- `status()`
- `allowed()`: abhi allowed statuses ki nayi list, enum ke kram mein
- `moveTo(status)`: allowed tha aur ho gaya to true, warna false aur kuch nahi badalta
- `goal(team)`: ek goal aur. `PLAYING` aur `EXTRA_TIME` mein goals mein ginta hai, `SHOOTOUT` mein sirf shootout ke goals mein. Kisi aur status mein, ya jo team yahan khel nahi rahi uske liye, false return karta hai.
- `cancelGoal(team)`: **us ginti ka ek goal wapas leta hai jise `goal` abhi badhata**. Jahan `goal` false hai wahan false, aur jab wo ginti `0` ho tab bhi.
- `score()` aur `shootout()`: `2-1` jaise text, home pehle
- `winner()`: `FINISHED` hone par jeetne wale ka naam; usse pehle, `ABANDONED` ke baad aur draw par `-`. Goals barabar hon to shootout faisla karta hai.

Python mein methods ke naam `move_to` aur `cancel_goal` hain.
