Railway counter berths book karta hai. Berth train number, coach name aur berth number se pehchani jaati hai. Clerk coach name chhote ya bade letters mein type karta hai, aur dono ka matlab same coach hai.

**Class `Seat` likho** jisme `Seat(train, coach, berth)` ho:

- Do seats equal (`==`) hain jab train aur berth equal hon aur coach names **capital aur small letters ko ignore karke** equal hon.
- Equal seats `dict` mein ek hi key aur `set` mein ek hi item ki tarah kaam karein.
- Seat kabhi aisi cheez ke equal nahi hoti jo `Seat` nahi hai, jaise tuple `(train, coach, berth)`.
- `str(seat)` `train/COACH/berth` hai, coach capital letters mein.

Class ke aas paas ka program likha hua hai. Wo `Seat` se passenger tak ek `dict` aur ab tak poochhi gayi har seat ka ek `set` rakhta hai. Wo `q` commands chalata hai, aur har ek **naya** `Seat` object banata hai:

- `book train coach berth name`: seat khaali ho to `name` ko milti hai aur `ok` print hota hai; warna `taken by` aur holder ka name.
- `who train coach berth`: holder ka name ya `free`.
- `cancel train coach berth`: seat khaali karke `ok`, ya koi holder na ho to `free`.
- `count`: do numbers, abhi held seats aur ab tak poochhi gayi alag seats (`book`, `who` ya `cancel` se).
- `raw train coach berth`: nayi seat saade tuple `(train, coach, berth)` ke equal ho to `yes`, warna `no`.
- `show train coach berth`: seat print karta hai.
