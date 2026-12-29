**`ExamDesk` class likho**, jo exam ke din chaar chhote systems se poochkar student ko seat de, taaki kisi aur ko unhe jaanna na pade.

Ye classes tumhare hisse ke upar di hui hain:

- `Students`: `classOf(roll)` class return karta hai, anjaan roll number ke liye `0`.
- `Fees`: `due(roll)` batata hai kitne rupaye baaki hain.
- `Seating`: `seatOf(roll)` seat return karta hai, seat na ho to `0`; `free()` khaali seats ginta hai; `give(roll)` sabse chhoti khaali seat deta hai aur use return karta hai; `giveBack(roll)` student ki seat khaali karta hai.
- `Papers`: `paperFor(klass, seat)` paper ka code return karta hai.

Tumhe `ExamDesk(students, fees, seating, papers)` likhna hai, teen methods ke saath:

- `arrive(roll)` ek text return karta hai, jo pehle fit ho:
  1. `unknown`: roll number pata nahi.
  2. `fees`: kuch paisa abhi baaki hai.
  3. `full`: student ke paas seat nahi aur koi khaali bhi nahi.
  4. `seat S paper P`. Jiske paas seat hai wo usi par rehta hai; warna desk ek seat deta hai.
- `arriveGroup(rolls)` doston ke group ko bithata hai, **sab ya koi nahi**. Agar koi unknown hai ya uski fees baaki hai, ya **bina** seat walon ke liye seats kam hain, to false return karta hai aur `give` ek baar bhi call nahi hota. Warna list ke kram mein seats deta hai aur true return karta hai. Group ke roll number sab alag hote hain.
- `leave(roll)` seat wapas karta hai aur true return karta hai. Seat na ho to false.

Do desk, `a` aur `b`, **unhi chaar objects** ke upar kaam karte hain, aur office bina kisi desk ke bhi seat deta hai.

Python mein: `class_of`, `seat_of`, `give_back`, `paper_for`, `arrive_group`.
