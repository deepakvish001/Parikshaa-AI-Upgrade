`n` screenings ke liye **seat booking system design karo**. Screening `s` me kuch seats hain aur har seat ki ek price.

Booking ek **pass** ke saath `k` seats maangti hai:

| Pass | `k` seats ke deta hai | Ek booking me max seats |
|---|---|---|
| `regular` | `price * k` | koi limit nahi |
| `student` | `price * k // 2` | `4` |
| `crew` | `0` | `2` |

`State` likho, ek `Enum` jisme `CONFIRMED`, `WAITING` aur `CANCELLED` hain; abstract class `Pass` jisme abstract method `cost(price, k)` ho, har pass ki ek subclass, aur class method `Pass.of(name)` jo pass object return kare. Booking ko dataclass me rakho.

`Festival(screenings)` ko `(seats, price)` pairs ki list milti hai. Screenings `1` se numbered hain, aur bookings bhi, poore festival me. Iske methods lines ki list return karte hain:

- `book(s, name, k)`: `k` pass ki limit se ya screening ki seats se zyada ho to `not allowed`; koi booking number use nahi hota. Warna, agar is screening ke liye **koi wait nahi kar raha** aur `k` seats free hain, to `B confirmed A` (`B` booking number, `A` diya gaya paisa). Warna line ke ant me: `B waiting`.
- `cancel(b)`: `b` hai hi nahi ya cancel ho chuki hai to `no booking`. Confirmed booking seats chhodti hai aur `refund R` deti hai: diya paisa minus har seat ke `10`, par `0` se neeche nahi. Waiting booking line se nikalti hai aur `removed` return hota hai.
- **Kisi bhi** safal cancel ke baad us screening ki line ka aage wala dekho. Jab tak wo free seats me fit ho, use confirm karo aur line `promoted B A` jodo. Jo pehla fit na ho, wahin ruk jao, chahe baad wala fit hota ho.
- `info(b)`: `b` nahi hai to `no booking`; warna state ka naam aur wo paisa jo festival ke paas abhi uska hai.
- `show(s)`: `free F waiting W`, jahan `W` line me bookings ki ginti hai.
- `money()`: saara diya paisa minus saara refund.
