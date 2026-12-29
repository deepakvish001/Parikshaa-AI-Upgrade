## Problem

**Write two desks that use what they are handed, and one function that joins a shop.**

```text
Input                    Output
6                        north asha paid 40
price north pen 20       40
order north asha pen 2   -1
order north ravi ink 1   no
refund north asha 50     40
total north              21 21 1
try 7 3
```

Two pens at 20 cost 40. The refund of 50 is refused because the ledger holds 40. The program's own desk uses the program's parts, so its 21 does not appear in the shop.

## Understand The Problem

- A desk names its needs in the constructor. Anyone who reads that one line knows them all.
- The desk does not know who else holds the ledger. The wiring decides that.
- The catalog is asked at each order, because a price can change.

> **Note:** This is dependency injection. It needs no framework: a constructor and one function are enough.

## Coming Up With The Solution

### Example 1: a shop with ink at 9

One ink is ordered, and the shared ledger holds 9. A refund of 10 is refused. A refund of 9 is paid, and the ledger holds 0.

**Why this example?** The refund desk can judge correctly only because it holds the same ledger as the order desk.

### Brute force

Let each desk make its own ledger. Each class works alone, but money taken at one desk is unknown at the other. The program also cannot put a test ledger in.

### Optimal

Keep the handed parts in private fields and use only them. `wireShop` makes the ledger in a variable, gives it to both desks and to the shop, and so each call builds a complete, separate shop.

```text
     wireShop(catalog, messenger)  makes one Ledger and joins:

        Shop ------------------------------+
         |            |                    |
     OrderDesk    RefundDesk               |
      |  |  |       |    |                 |
      |  |  +-------|----+--> Messenger    |
      |  +----------+-------> Ledger <-----+
      +---------------------> Catalog
```

## Writing The Solution

Read the input, call `wireShop`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) for a command and the extra space is O(1).

Common mistake: A shared static ledger. It looks practical with one shop, and mixes the money as soon as there are two.

**A class says what it needs, and somebody outside decides what it gets.**
