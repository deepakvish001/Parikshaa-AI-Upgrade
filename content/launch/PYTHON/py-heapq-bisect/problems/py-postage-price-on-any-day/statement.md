The post office keeps the history of stamp prices. A price entered for day `d` holds from that day until the next day that has its own entry. Entries are typed in **any order**.

**Write the class `PriceBook`** with these methods. `set(day, price)` enters a price; a second entry for the same day **replaces** the first. `drop(day)` removes the entry of exactly that day and returns `True`, or returns `False` if there is none. `price_on(day)` returns the price in force on that day, or `-1` if the day is before every entry. `changes(first, last)` returns how many entries have a day from `first` to `last`, both included. `copy()` returns a new `PriceBook` with the same entries; later work on either book **must not affect** the other.

The program around the class is written for you. It keeps three books, numbered 0 to 2, all empty at the start.
