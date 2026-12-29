## Problem

**Let one terminal take cards through any bank, without knowing any bank's codes.**

```text
Input               Output
6                   north c1 25000
open gate north 3   north c1 25000
north 91 0 51       paid
pay gate c1 250     north c2 8000
pay gate c2 80      declined
pay gate c2 40      north c2 4000
takings gate        paid
                    290
```

The first answer is 91, so the terminal asks again and gets 0. Code 51 is a refusal and is not asked twice. 250 and 40 were paid, 290 in all.

## Understand The Problem

- North wants paise and the card first, South wants rupees first. Only the gateways know that.
- Every answer that is not listed is a refusal, so a new code cannot cause a loop.
- The takings belong to the terminal, not to the bank.

> **Note:** A class that gives a foreign interface the shape you need is called an adapter.

## Coming Up With The Solution

### Example 1: a terminal with two tries

South has the answers `wait`, `done`, `low`. A payment of 60 hears `wait` and `done`: it is paid at the second try. A payment of 90 hears `low` and is declined at once. The takings are 60.

**Why this example?** The same loop would do for North, whose answers are numbers.

### Brute force

Put an `if` for the bank into `pay`, once before the call and once after it. Two banks work. The third brings two more branches into a method that should be about paying.

### Optimal

Choose the three words the terminal really acts on. Each gateway turns the call and the answer of its bank into them. The terminal keeps the loop, the tries and the takings, and any gateway can be handed in, also by `use`.

```text
                      «interface»
   Terminal --------> Gateway
   pay, use,          charge(card, rupees): paid, declined, busy
   takings              ^           ^            ^
                        |           |            |
              NorthGateway    SouthGateway    SlipGateway
                        |           |         (the program's)
                        v           v
                NorthLine         SouthLine
          swipe(card, paise)      transfer(rupees, card)
             0, 91, 96, ...       done, wait, ...
```

## Writing The Solution

Make one `Terminal`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(t) for a payment with t tries and the extra space is O(1) for a terminal.

Common mistake: Making a gateway that passes the bank's code through. The interface looks clean, but the terminal still has to know what 91 means.

**Translate foreign codes at the border, and speak your own words inside.**
