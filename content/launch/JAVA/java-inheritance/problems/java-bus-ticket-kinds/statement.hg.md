Ek town bus ticket bechti hai. Class `Ticket` pehle se likhi hai. Wo full ticket hai: `fare(km)` `11 + 2 * km` hai, `name()` `full` hai, aur `roundTrip(km)` do fare minus 5 hai, 0 se neeche kabhi nahi. `roundTrip` `fare` ko call karta hai, aur ise override nahi kar sakte.

**`Ticket` ki teen child classes likho, har ek ka apna `name()` aur `fare(int km)`.**

- `HalfTicket`: naam `half`, full fare ka aadha, **upar** round kiya hua.
- `SeniorTicket`: naam `senior`, full fare ka 70%: full fare guna 7, bhaag 10, neeche round.
- `PassTicket`: naam `pass`, 10 km tak free; uske baad 10 se upar har km ke 2.

Classes ke aas paas ka program har passenger ka ticket `Ticket` variable mein rakhta hai aur uska naam, fare aur round trip print karta hai.
