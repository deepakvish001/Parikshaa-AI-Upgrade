Ek night bus me `N` seats hain, `1` se `N` tak. Waiting list me zyada se zyada `W` log ho sakte hain. **Booking desk likho**, class `BusDesk(N, W)`.

Waiting list ka ek hi order hai: **saare waiting senior citizens pehle**, phir baaki sab. Har group ke andar jisne pehle book kiya wo aage hai.

`BOOK name s` (method `book`): senior citizen ke liye `s` `1` hai, warna `0`.
- Agar koi seat free hai to **sabse chhoti free seat** do: `CONFIRMED id seat`.
- Warna, agar `W` se kam log wait kar rahe hain, to vyakti ko jodo: `WAITING id pos`, jahan `pos` waiting list me jagah hai, 1 se gini hui.
- Warna: `SOLD OUT`. Koi id use nahi hoti.

Ids `1, 2, 3, ...` hain, accept hui bookings ke order me.

`CANCEL id` (method `cancel`):
- `NOT FOUND` agar ye id kabhi di hi nahi gayi.
- `ALREADY CANCELLED` agar pehle hi cancel ho chuki hai.
- Agar ticket ke paas seat thi aur koi wait kar raha hai, to waiting list ka pehla vyakti wo seat turant le leta hai: `CANCELLED id MOVED other seat`.
- Baaki har case me: `CANCELLED id`.

`STATUS id` (method `status`): `CONFIRMED seat`, `WAITING pos`, `CANCELLED` ya `NOT FOUND`.

`AT k` (method `at`): waiting list ki jagah `k` wale vyakti ka `id name`, ya `NOBODY` agar aisi jagah nahi.

`REPORT` (method `report`): `confirmed waiting cancelled`, har state me abhi kitne tickets hain.
