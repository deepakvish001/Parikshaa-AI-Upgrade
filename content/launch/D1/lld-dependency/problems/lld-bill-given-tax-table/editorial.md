## Problem

**Let a bill work out its tax with any table that somebody hands to it.**

```text
Input            Output
7                yes
rate food 5      yes
rate toys 18     no
add 1 food 110   50
add 1 toys 250   410
add 1 gold 900
tax 1
total 1
```

The table says 5 % for food and 18 % for toys. The taxes are 5 and 45, so 50. Gold is unknown and is refused, and the total is 110 + 250 + 50 = 410.

## Understand The Problem

- The table decides the rates and the calculator decides how a bill is added up. These are two jobs, so there are two classes.
- The table stays alive and can change. So a thing is stored with its category, and its rate is asked for later.
- Both calculators look at the same rates, one of them through the holiday table.

> **Note:** Handing a class what it needs is called dependency injection. The constructor is the usual door.

## Coming Up With The Solution

### Example 1: a stationery shop on a festival day

Pens have 12 %. A pack for 150 is added to calculator 2. The holiday table says 6, so the tax is 9. The shop then sets pens to 18. The holiday table says 9, and the tax of the same pack is 13.

**Why this example?** The pack was added once, yet its tax follows the table.

### Brute force

Write the rates into the calculator. It is right until the first new rate. For a holiday you would need a copy of the whole class.

### Optimal

The constructor takes a `TaxTable` and stores it. `add` asks it once to see whether the category is known. `tax` asks again for every thing. The word `RateTable` never appears inside the calculator, so any table fits.

```text
   BillCalculator ---------------> «interface»
   table, things                    TaxTable
   add, tax, total                  rate(category)
                                      ^      ^
                                      |      |
                               RateTable    HolidayTable
                               setRate      (the program's)
```

## Writing The Solution

Make one `BillCalculator`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) for a question and the extra space is O(n).

Common mistake: Writing `new RateTable()` inside `BillCalculator`. Then nobody outside can change the rates, and a test cannot give it a small table.

**Do not build what you need, ask for it in the constructor.**
