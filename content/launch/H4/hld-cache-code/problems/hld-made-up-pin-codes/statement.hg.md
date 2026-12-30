**Ek class `PinDesk` likho jo PIN code ka post office dhoondhe, aur jo PIN codes hain hi nahi unke sawaal database tak na jaane de.**

Saare asli PIN codes ki list ke liye memory nahi hai, isliye database ke aage do chhote madadgaar hain: bits ki ek line, aur kuch **marks** jo kehte hain "ye PIN nahi hai".

Program ek `PinDesk(pins, size, life, limit, find)` banata hai. `pins` un PIN codes (numbers) ki list hai jo abhi hain. `find(pin)` database se poochta hai aur office ka naam ya `None` lautata hai.

**Bits.** Kul `size` bits hain, shuru me sab off. `spots(pin, size)` diya hua hai aur PIN ke 3 spots lautata hai, jinme se kuch same ho sakte hain: `pin % size`, `pin // 7 % size` aur `pin % 1000 * 13 % size`. Jo bhi PIN asal me hai, uske spots on karo. Bits kabhi off nahi kiye jaate.

- `look(now, pin)` office ka naam ya `None` lautata hai:
  1. Agar PIN ka koi bhi spot off hai, to ye PIN ho hi nahi sakta. `None` lautao: na sawaal, na mark.
  2. Agar PIN ka zinda mark hai, to bina sawaal ke `None` lautao. `t` par bana mark tab tak zinda hai jab tak `now < t + life`; use karne se uski life nahi badhti.
  3. Warna `find` se poocho, chahe wo PIN asal me ho hi nahi. Wo `None` lautaye to `now` par mark banao. Zyada se zyada `limit` zinda marks rakhe jaate hain: usse zyada hone lagein to jo sabse pehle bana tha use hatao.
- `opened(pin)`: ab se ye PIN hai, aur agle `look` ko wo milna chahiye.

Offices ke naam mat rakho. Office band hone par desk ko koi nahi batata: bits on rehte hain, aur `find` `None` lautata hai.

**Java, C++ aur JavaScript me.**

- `None` ki jagah `look` aur `find` Java aur JavaScript me `null` lautate hain, aur C++ me `nullopt` (type `optional<string>`).
- Java: `find` ek `Finder` object ke roop me milta hai; `finder.find(pin)` database se poochta hai. C++ aur JavaScript me ye ek function hai, `find(pin)`.
- `pins` Java me `List<Integer>`, C++ me `vector<int>` aur JavaScript me array hai. `spots(pin, size)` 3 numbers ka array lautata hai.
- `a // b` neeche round kiya hua bhaag hai: 0 ya usse bade poore numbers ke liye Java aur C++ me `a / b`, JavaScript me `Math.floor(a / b)`.
