**Ek exam centre ka staff design karo jo answer sheets ko marks files me badalta hai: batao kitne log scan karenge, kitne read, kitne upload, aur noon par kitne log ek stage se doosri par jaayenge.** `plan(need)` likho. Wo `{"scan": a, "read": b, "upload": c, "move": m}` lautata hai. Agar ek bhi design aisa na ho jo saari zarooratein poori kare, to `None` lautao.

`need` ek dict hai. Slot `t` me `sheets[t]` sheets aati hain, slot `0` se. `rates[t]` me `[scan, read, upload]` hai: slot `t` me har stage ka ek aadmi kitni sheets kar sakta hai. Teen dher hain, shuru me khaali: paper, scanned, read.

Slot `noon` se `m` readers read ke bajay upload par kaam karte hain. `m` negative ho to `-m` uploaders read karte hain. Yaani in slots me `b - m` readers aur `c + m` uploaders hote hain; `a` wahi rehta hai. Ginti 0 se neeche jaaye to 0 log maane jaate hain.

Har slot me ye steps isi kram me hote hain:

1. **Aana.** Nayi sheets paper ke dher par jaati hain.
2. **Upload.** Uploaders read ke dher se sheets uthate hain, aur wo poori ho jaati hain.
3. **Read.** Readers scanned ke dher se sheets read ke dher me daalte hain.
4. **Scan.** Scanners paper ke dher se sheets scanned ke dher me daalte hain.
5. **Ginti.** Ab disk par scanned ka dher plus read ka dher hai.

Har stage is slot me apne log guna is slot ka rate jitni sheets aage badhata hai. Dher me itni na hon to poora dher aage jaata hai. Yaani ek sheet ek slot me zyada se zyada ek stage paar karti hai.

Design tab tikta hai jab ye chaaron sach hon:

- `staff`: `b - m` aur `c + m` dono kam se kam 1 hon;
- `disk`: kisi ginti me disk par `room` se zyada sheets na hon (paper disk par jagah nahi leta);
- `evening`: aakhri slot ke baad teeno dher khaali hon;
- `cost`: `a * prices[0] + b * prices[1] + c * prices[2] + |m| * move_price` zyada se zyada `budget` ho.

Ranges: `scan`, `read`, `upload` 1 se 15, `move` -14 se 14, poore number. **Jo bhi design tikta hai wo sahi hai.** Program me simulator hai; tum `simulate(need, design)` aur `report(need, design)` call kar sakte ho.

**Java, C++ aur JavaScript me.**

- Java aur C++: `need` ek object hai jisme wahi naam hain, jaise `need.move_price`. `rates` me teen-teen numbers ki rows hain. `Design` lautao, ya jab koi design na tike to `null` (Java) ya `nullopt` (C++).
- JavaScript: `need` ek object hai. `{ scan, read, upload, move }` ya `null` lautao.
- Java me `simulate` aur `report` `Simulator` ke andar hain.
