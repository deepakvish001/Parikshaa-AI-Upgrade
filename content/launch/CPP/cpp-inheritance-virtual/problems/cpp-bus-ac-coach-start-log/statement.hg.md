Do child classes aise likho ki coach banne par chain ka har level ek line print kare, parent pehle.

`Vehicle` likhi hui hai: `Vehicle(int seats)` print karta hai `Vehicle <seats>`, aur `seats()` ye number deta hai.

- `Bus`, `Vehicle` ki public child. `Bus(int seats, int route)` print kare `Route <route>`.
- `AcBus`, `Bus` ki public child. `AcBus(int seats, int route, int temp)` print kare `Cooling <temp>`. AC bus hamesha `2` seats cooling unit ke liye rakhti hai, isliye uske `Vehicle` hisse ko `seats - 2` milta hai.

Har level apni line agle se pehle print kare. Phir program coach ki seats, `const Vehicle&` se padh kar, running total mein jodta aur print karta hai.
