Ek bus me `N` seats hain, `1` se `N` tak, aur waiting list me zyada se zyada `W` log. **Booking desk likho**, class `BusDesk(N, W)`.

Waiting list me **saare senior citizens pehle**, phir baaki; har group me jisne pehle book kiya wo aage.

`BOOK name s` (method `book`): senior citizen ke liye `s` `1`, warna `0`.
- Seat free ho to **sabse chhoti free seat** do: `CONFIRMED id seat`.
- Warna, `W` se kam log wait karte hon to jodo: `WAITING id pos` (`pos` list me jagah, 1 se).
- Warna: `SOLD OUT`. Koi id use nahi hoti.

Ids `1, 2, 3, ...`, accept hui bookings ke order me.

`CANCEL id` (method `cancel`):
- `NOT FOUND` agar ye id kabhi di hi nahi.
- `ALREADY CANCELLED` agar pehle cancel hui.
- Ticket ke paas seat thi aur koi wait kar raha ho to list ka pehla vyakti wo seat turant leta hai: `CANCELLED id MOVED other seat`.
- Baaki har case: `CANCELLED id`.

`STATUS id` (method `status`): `CONFIRMED seat`, `WAITING pos`, `CANCELLED` ya `NOT FOUND`.

`AT k` (method `at`): waiting list ki jagah `k` wale ka `id name`, ya `NOBODY`.

`REPORT` (method `report`): `confirmed waiting cancelled`, har state me abhi kitne tickets.
