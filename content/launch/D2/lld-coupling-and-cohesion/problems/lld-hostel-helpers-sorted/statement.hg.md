**`HostelUtils` ke functions ko teen classes mein baanto**, taaki ek hi program kai hostels ke kaam aaye, har ek ke apne numbers ke saath.

`HostelUtils` starter mein hai aur chalta hai, par sirf ek hostel ke liye: ek floor par 10 rooms, mess ka rate 90, aur aise hi baaki. Uske functions ka aapas mein koi rishta nahi. Teeno nayi classes abhi usi par tiki hain aur unhe diye gaye numbers ko nahi dekhti.

- `RoomPlan(perFloor)`: har floor par `perFloor` rooms hain. Rooms ke number poori building mein 1, 2, 3, … chalte hain, aur sabse neeche ka floor `0` hai.
  - `label(room)` text `floor-place` return karta hai, jahan `place` har floor par 1 se ginta hai. Ek floor par 10 rooms hon to room 12 `1-2` hai.
  - `sameFloor(a, b)` batata hai ki do rooms ek hi floor par hain ya nahi.
- `MessPlan(rate, rebate, least)`:
  - `bill(days, absent)` `days * rate` return karta hai. `absent` kam se kam `least` ho to usme se `absent * rebate` kam hota hai.
- `LateFine(perDay, cap)`:
  - `fine(days)` `days * perDay` return karta hai, par `cap` se zyada kabhi nahi.

Program kai hostels ke objects rakhta hai aur unhe baari baari istemal karta hai. Har object ko apne numbers khud yaad rakhne hain. `HostelUtils` ko tum hata sakte ho.

Python mein method ka naam `same_floor` hai.

Python mein methods ke naam `room_label`, `mess_bill` aur `late_fine` hain.
