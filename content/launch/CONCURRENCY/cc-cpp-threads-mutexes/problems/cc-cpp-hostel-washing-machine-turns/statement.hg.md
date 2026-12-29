Hostel mein `m` washing machines hain, `0` se `m - 1`, aur `k` students, har ek ek thread. **Class `LaundryRoom` likho.**

- `LaundryRoom(int m)` saari `m` machines free se shuru karta hai.
- `void wash(const function<void(int)>& run)` free machine ka wait karta hai, use leta hai, uske number ke saath `run(machine)` chalata hai, phir machine wapas deta hai.

Ek machine par ek samay do washes kabhi nahi. **Alag machines wale students ek saath dhoyein**: `run` chalte waqt mutex mat pakdo.

`std::unique_lock` ke saath `std::mutex` use karo, aur `std::condition_variable` ki jagah `CondVar` (wahi `wait`, `notify_one`, `notify_all`).

Bahar ka program likha hua hai. Har din ke liye wo kul dhulai ke minutes, ek saath dhone wale students ki sabse badi ginti, aur kya do ne kabhi ek machine share ki, print karta hai.
