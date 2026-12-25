A mess has a **base** price list. On special days a new, empty layer of prices is put on top; more layers can be put on top of that. The price of an item is taken from the **highest** layer that has it.

**Write the class `Menu`.** `Menu(base)` gets a dictionary of base prices and must keep using that same dictionary.
- `new_day()`: put a new empty layer on top.
- `end_day()`: remove the top layer and return `True`. If only the base is left, return `False` and change nothing.
- `put(item, price)`: set a price in the **top** layer.
- `off(item)`: remove the item from the **top layer only** and return `True`. If the top layer does not have it, return `False`.
- `base_price(item, price)`: set the price in the base, whatever the top layer is.
- `get(item)`: return the price, or `None` if no layer has the item.
- `count()`: return how many different items can be seen.

The code that reads the input and calls your class is written for you.
