**Write the classes `NorthKits`, `SouthKits` and `KitShop`**, so that a shop can pack a festival kit whose lamp, sweet and card come from one region.

Four interfaces are given:

- `Lamp`: `name()` and `price()`.
- `Sweet`: `add(pieces)` puts more pieces into the box, `box()` returns its text, and `price()` is the price of all the pieces in it now.
- `Card`: `text()`. A card is free.
- `KitFactory`: `makeLamp()`, `makeSweet(pieces)` and `makeCard(name)`.

The two families, for 6 pieces and the name `asha`:

- `NorthKits()`: lamp `diya`, 30 rupees. Sweet `laddu-6`, 12 rupees a piece, and for every full 10 pieces in the box one is free. Card `shubh-diwali-asha`.
- `SouthKits()`: lamp `vilakku`, 80 rupees. Sweet `mysore-pak-6`: 50 rupees for every 4 pieces, and a last part of fewer than 4 also costs 50. Card `iniya-deepavali-asha`.

`KitShop()` knows no region at first:

- `addRegion(region, factory)`: from now on kits for `region` are made by `factory`. If the region is known already, the new factory takes its place. **Kits that are packed already do not change.**
- `pack(region, name, pieces)` packs a kit and returns its number: 1, 2, 3, … For an unknown region it returns `0`, and no number is used up.
- `addSweets(number, pieces)` adds pieces to a packed kit and returns true, or false when there is no such kit.
- `price(number)` returns lamp plus sweet, or `-1` when there is no such kit.
- `open(number)` returns a list of three texts: lamp name, sweet box, card. It is empty when there is no such kit.

The program has a third factory, `OwnKits`, for regions that you do not know.

In Python the methods are `make_lamp`, `make_sweet`, `make_card`, `add_region` and `add_sweets`.
