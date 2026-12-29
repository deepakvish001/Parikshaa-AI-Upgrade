## Problem

**Model a machine that moves coins between three places and never leaves a sale half done.**

```text
Input                Output
11                   yes
new m1 largest       yes
open m1              yes
load m1 chips 12 5   yes
coins m1 5 2         yes
coins m1 1 4         yes
close m1             yes
insert m1 10         ok
insert m1 10         5 1 1 1
buy m1 chips         26
take m1
cash m1
```

20 is inserted for chips at 12. The two 10s join the machine's coins, 8 is picked as 5, 1, 1, 1, and 26 stays in the machine.

## Understand The Problem

- Own coins, inserted coins and tray are three different things, so they are three fields.
- `cancel` gives back the very coins that came in, so the credit is a list, not only a number.
- Service is one flag that every method checks first.

> **Note:** How to pick change is a decision that shops change. It lives behind `ChangeMaker`, not in the machine.

## Coming Up With The Solution

### Example 1: a machine that cannot pay

The slot costs 3, the machine is empty, and a buyer inserts 5 and 5. The copy holds two 5s, and 7 is to be paid. `LargestFirst` takes one 5, 2 is left over, and the answer is `no_change`. The copy is thrown away: cash is still 0 and the credit is 10.

**Why this example?** It shows that a refused sale changes nothing, although the coins were already counted together.

### Brute force

Put the inserted coins straight into the cash box and keep the credit as a number. A failed sale must then be repaired by hand, and `cancel` no longer knows which coins came in.

### Optimal

`buy` asks its questions in the order of the words. Then it copies the own coins, adds the inserted ones and gives the change maker another copy. Only when change is found are the fields replaced, all in one place. So there is no moment in which the machine is half sold, and any change maker fits.

```text
   SnackMachine ----------------> «interface» ChangeMaker
   own coins, inserted, tray        pick(amount, coins)
   service or not                      ^          ^
        |                              |          |
        | 0..*                   LargestFirst  SmallestFirst
      Slot                                     (the program's)
   price, count
```

## Writing The Solution

Make one `SnackMachine`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(c) for a sale of c coins and the extra space is O(c).

Common mistake: Handing the change maker the very map the machine goes on using. `LargestFirst` only reads it, so your own tests pass; `SmallestFirst` uses it up, and every coin is counted out twice.

**First work out the whole step on a copy, then change your fields.**
