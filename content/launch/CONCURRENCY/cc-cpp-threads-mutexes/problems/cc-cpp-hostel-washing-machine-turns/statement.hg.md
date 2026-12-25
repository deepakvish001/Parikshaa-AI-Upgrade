Ek hostel mein `m` washing machines hain, `0` se `m - 1` tak numbered, aur `k` students ke kapde dhone hain. Har student ek thread hai.

**Class `LaundryRoom` likho.**

- `LaundryRoom(int m)` saari `m` machines free se shuru karta hai.
- `void wash(const function<void(int)>& run)` kisi machine ke free hone ka wait karta hai, use leta hai, uske number ke saath `run(machine)` chalata hai, aur phir machine wapas deta hai.

Ek machine par ek samay do washes kabhi nahi ho sakte. Dhulai dheeri hai, isliye **alag machines wale students ek saath dhoyein**: `run` chalte waqt mutex pakde mat rakho.

`std::unique_lock` ke saath `std::mutex` use karo, aur `std::condition_variable` ki jagah `CondVar` (wahi `wait`, `notify_one`, `notify_all`).

Class ke aas paas ka program likha hua hai. Har din ke liye wo kul dhulai ke minutes, ek saath dhone wale students ki sabse badi ginti, aur kya kabhi do ne ek machine share ki, ye print karta hai.
