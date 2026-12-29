## Problem

**Move money only when the balance, all the limits and the other wallet agree.**

```text
Input              Output
8                  ok
wallet asha 200    ok
daily food 50      limit
limit asha food    ok
add asha 1 100     add:100:100 pay:30:70 pay:30:40
pay asha 1 30
pay asha 1 30
pay asha 2 30
statement asha 5
```

The limit has heard of 30 on day 1, so 30 more is refused. Day 2 starts from 0. The statement shows only what really happened.

## Understand The Problem

- Asking (`allows`) and telling (`spent`) are two calls. Asking may be repeated, telling may not.
- The day's count belongs to the limit, because several wallets may share it.
- `low`, `limit`, `full` is an order of checks, so write it once.

> **Note:** An entry is made in the same step that changes the balance. The two can then never differ.

## Coming Up With The Solution

### Example 1: a brother and a sister with one pocket limit

Both wallets hold the same `DayLimit(100)`. Tara pays 70. Om wants to pay 40: 70 + 40 is 110, so `limit`. He pays 30, and the limit is used up for both.

**Why this example?** If each wallet kept its own count, Om's 40 would have passed.

### Brute force

Put the day, the sum and the number of spendings into `Wallet`, with an `if` for each. It works for one wallet and two known limits. A shared limit and the program's `Guard` do not fit.

### Optimal

Each limit is an object with its own memory. The wallet holds a list of them. One private method gives the reason for a refusal, one changes the balance and writes the entry. `send` first asks everybody, also the other wallet for room, and changes only after that. `statement` returns a copy.

```text
     «interface»
        Limit <------------------ Wallet ----> other Wallet
   allows(day, amount)     0..*   add, pay, send      (send)
   spent(day, amount)             balance, statement
     ^      ^       ^             |
     |      |       |             +-- entries "kind:amount:balance"
 DayLimit CountLimit Guard
                    (the program's)
```

## Writing The Solution

Make one `Wallet`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(l) for a spending with l limits and the extra space is O(n) for n entries.

Common mistake: Taking the money first and then finding the other wallet full. The money is gone, and the limits have heard of a spending that never was.

**First ask everybody, then change everything.**
