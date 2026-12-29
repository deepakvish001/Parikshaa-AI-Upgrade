Do ticket classes likho jinka `fare(int km)` parent ke fare mein charge jodta hai.

`Ticket` likhi hui hai: `Ticket(int base, int rate)` aur virtual `int fare(int km) const`, jo `base + rate * km` deta hai. `base` aur `rate` **private** hain.

- `NightTicket`, `Ticket` ki public child, `NightTicket(int base, int rate, int extra)`: `Ticket` fare **plus** `extra`.
- `LuggageNightTicket`, `NightTicket` ki public child, `LuggageNightTicket(int base, int rate, int extra, int bags)`: `NightTicket` fare **plus** har bag ke `15`. `km` `0` ho to passenger chadha hi nahi, isliye bag charge nahi.

Program saare tickets ko `Ticket*` mein rakhta hai aur har ek se trip ka fare poochta hai.
