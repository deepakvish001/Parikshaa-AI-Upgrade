**Free the card terminal from the codes of one bank**, so that it can work with any bank and change banks during the day.

`OldTerminal` in the starter works, but only with North Bank: it sends paise and compares the answer with North's code numbers.

The two bank lines are given and cannot be changed:

- `NorthLine` has `swipe(card, paise)` and returns a number: `0` is paid, `91` and `96` mean busy, **every other number** is a refusal.
- `SouthLine` has `transfer(rupees, card)` and returns a word: `done` is paid, `wait` means busy, **every other word** is a refusal.

The interface `Gateway` is given too. Its method `charge(card, rupees)` returns one of three words: `paid`, `declined` or `busy`. Write:

- `NorthGateway(line)` and `SouthGateway(line)`: each is a `Gateway` over its bank's line. One `charge` uses the line exactly once.
- `Terminal(gateway, tries)`:
  - `pay(card, rupees)` charges the card and returns the gateway's word. While the answer is `busy` it asks again, up to `tries` times in all; then it returns `busy`.
  - `use(gateway)` changes to another gateway for the next payments. The takings stay.
  - `takings()` returns the rupees of all payments of this terminal that were `paid`.

Several terminals work at once, and the program has a gateway of its own.
