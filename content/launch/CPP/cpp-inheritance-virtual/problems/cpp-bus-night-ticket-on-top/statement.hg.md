Ek bus company ke teen ticket hain. Class `Ticket` likhi hui hai: `Ticket(int base, int rate)` aur virtual `int fare(int km) const`, jo `base + rate * km` deta hai. Uske `base` aur `rate` **private** hain.

**Do classes likho.**
- `NightTicket`, jo `Ticket` ki public child ho, `NightTicket(int base, int rate, int extra)` se bane. Uska fare `Ticket` wala fare **plus** `extra` hai.
- `LuggageNightTicket`, jo `NightTicket` ki public child ho, `LuggageNightTicket(int base, int rate, int extra, int bags)` se bane. Uska fare `NightTicket` wala fare **plus** har bag ke `15` hai. Agar `km` `0` hai, to passenger bags lekar chadha hi nahi, isliye bag charge nahi judta.

Program saare tickets ko `Ticket*` pointers mein rakhta hai aur har ek se trip ka fare poochta hai.
