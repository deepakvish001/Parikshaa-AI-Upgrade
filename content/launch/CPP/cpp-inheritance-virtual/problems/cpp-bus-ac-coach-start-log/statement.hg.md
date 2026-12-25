Depot har coach ko taiyaar karte waqt ek start log likhta hai. Class `Vehicle` likhi hui hai: `Vehicle(int seats)` print karta hai `Vehicle <seats>`, aur `seats()` ye number wapas deta hai.

**Do classes likho.**
- `Bus`, jo `Vehicle` ki public child ho. `Bus(int seats, int route)` print kare `Route <route>`.
- `AcBus`, jo `Bus` ki public child ho. `AcBus(int seats, int route, int temp)` print kare `Cooling <temp>`. AC bus hamesha `2` seats cooling unit ke liye rakhti hai, isliye uske `Vehicle` wale hisse ko `seats - 2` milta hai.

Chain ka har level apni line agle level se pehle print kare. Coach banane ke baad program uski seats, `const Vehicle&` se padh kar, running total mein jodta hai aur total print karta hai.
