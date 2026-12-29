`Ticket` ki teen child classes likho, har ek ka apna `name()` aur `fare(int km)`.

`Ticket` likhi hui hai, full ticket: `fare(km)` `11 + 2 * km`, `name()` `full`, aur `roundTrip(km)` do fares minus 5 hai. Ye 0 se neeche nahi. `roundTrip` `fare` call karta hai aur override nahi ho sakta.

- `HalfTicket`: name `half`, full fare ka aadha, **upar** round.
- `SeniorTicket`: name `senior`, full fare ka 70%: full fare guna 7, bhaag 10, neeche round.
- `PassTicket`: name `pass`, 10 km tak free; uske baad 10 se upar har km ke 2.

Program har ticket ko `Ticket` variable mein rakh kar name, fare aur round trip print karta hai.
