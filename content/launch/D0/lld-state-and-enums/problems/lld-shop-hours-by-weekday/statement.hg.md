**`Day` enum aur `Shop` class likho**: har din apne ghante khud jaanta hai, aur dukaan sirf apni chhuttiyan jodti hai.

Ek market ki saari dukaanon ke ghante ek jaise hain. `opens` pehla khula ghanta hai, `closes` wo ghanta hai jab shutter phir neeche hota hai:

- `MON`, `TUE`, `THU`: 9 se 20
- `WED`: 9 se 14
- `FRI`: 9 se 21
- `SAT`: 10 se 22
- `SUN`: band, dono numbers `0` hain

`Day` mein `MON` se `SUN` tak saat constants hain, in methods ke saath:

- `opens()`, `closes()`
- `hoursOpen()`: kitne ghante khula rehta hai
- `isOpenAt(hour)`: `opens` se lekar `closes` se pehle tak true
- `next()`: agla din; `SUN` ke baad `MON` aata hai

`Shop()` ki shuru mein koi chhutti nahi hoti:

- `holiday(day)`: **ye dukaan** us weekday par band rehti hai, har hafte. Usi din ka doosra call kuch nahi badalta.
- `isOpen(day, hour)`: kya ye dukaan khuli hai?
- `hoursAWeek()`: ek hafte mein iske khule ghante
- `waitFrom(day, hour)`: tab se khulne tak kitne ghante; khuli ho to `0`, kabhi na khule to `-1`.

Kisi dukaan ki chhutti ke baad bhi program `Day` se uske ghante poochta hai: wo market ke hain aur wahi rehte hain.

C++ aur JavaScript mein `Day` ek class hai jisme `name()` aur static `all()` hain, `MON` se saaton din.

Python mein methods ke naam `hours_open`, `is_open_at`, `is_open`, `hours_a_week` aur `wait_from` hain. Python ke `Enum` mein barabar value wale do constants ek ho jaate hain, isliye har ek ko uska number bhi do.
