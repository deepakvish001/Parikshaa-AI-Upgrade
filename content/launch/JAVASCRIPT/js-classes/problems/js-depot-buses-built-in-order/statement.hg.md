Ek bus depot diary likhta hai. **`Vehicle`, `Bus extends Vehicle` aur `SleeperBus extends Bus` likho.** Arguments `(name, log)`, `(name, seats, log)` aur `(name, seats, berths, log)` hain; `log(text)` diary mein ek line likhta hai. `name`, `seats`, `berths` aur `serial` public properties hain.

`label()` lautata hai: `Vehicle` ke liye naam; `Bus` ke liye parent ka label, phir ` seats=S`; `SleeperBus` ke liye parent ka label, phir ` berths=B`. Jo value **abhi object par rakhi nahi gayi** wo `?` dikhti hai.

Banate waqt, har constructor mein:
1. Pehle `enter Vehicle`, `enter Bus` ya `enter SleeperBus` likho, phir parent banao.
2. `Vehicle` agla `serial` (1, 2, …) leta hai, naam rakhta hai aur `label()` se `Vehicle #N ready: LABEL` likhta hai.
3. `Bus` aur `SleeperBus` `Bus fields` ya `SleeperBus fields` us pal likhte hain jab unke apne class fields bante hain.
4. Phir `seats < 1` ho to `Bus` `Error("no seats")` throw karta hai, `berths < 1` ho to `SleeperBus` `Error("no berths")`. Warna value rakhta hai aur `Bus ready: LABEL` ya `SleeperBus ready: LABEL` likhta hai.

`start()`: `Vehicle` `engine on` likhta hai. `Bus` parent ka start karta hai, phir `doors closed` likhta hai. `SleeperBus` `lights dimmed` likhta hai, parent ka start karta hai, phir `curtains drawn` likhta hai. `Bus` mein `grow(k)` bhi hai, jo `k` seats jodta hai.
