**`NorthKits`, `SouthKits` aur `KitShop` classes likho**, taaki dukaan aisa festival kit pack kare jiska lamp, sweet aur card ek hi region ke hon.

Chaar interfaces diye hue hain:

- `Lamp`: `name()` aur `price()`.
- `Sweet`: `add(pieces)` box mein aur pieces daalta hai, `box()` uska text return karta hai, aur `price()` abhi box ke saare pieces ka daam hai.
- `Card`: `text()`. Card free hai.
- `KitFactory`: `makeLamp()`, `makeSweet(pieces)` aur `makeCard(name)`.

Dono families, 6 pieces aur naam `asha` ke liye:

- `NorthKits()`: lamp `diya`, 30 rupaye. Sweet `laddu-6`, 12 rupaye ka ek piece, aur box ke har poore 10 pieces par ek free. Card `shubh-diwali-asha`.
- `SouthKits()`: lamp `vilakku`, 80 rupaye. Sweet `mysore-pak-6`: har 4 pieces ke 50 rupaye, aur aakhri hissa jisme 4 se kam hon wo bhi 50 ka. Card `iniya-deepavali-asha`.

`KitShop()` shuru mein koi region nahi jaanti:

- `addRegion(region, factory)`: ab se `region` ke kits `factory` banayegi. Region pehle se pata ho to nayi factory uski jagah le leti hai. **Jo kits pack ho chuke hain wo nahi badalte.**
- `pack(region, name, pieces)` kit pack karta hai aur uska number return karta hai: 1, 2, 3, … Anjaan region ke liye `0` return karta hai, aur koi number kharch nahi hota.
- `addSweets(number, pieces)` pack kiye hue kit mein pieces jodta hai aur true return karta hai, ya false jab aisa kit nahi hai.
- `price(number)` lamp aur sweet ka jod return karta hai, ya `-1` jab aisa kit nahi hai.
- `open(number)` teen texts ki list return karta hai: lamp ka naam, sweet box, card. Aisa kit na ho to list khaali hai.

Program ke paas teesri factory hai, `OwnKits`, un regions ke liye jo tum nahi jaante.

Python mein methods ke naam `make_lamp`, `make_sweet`, `make_card`, `add_region` aur `add_sweets` hain.
