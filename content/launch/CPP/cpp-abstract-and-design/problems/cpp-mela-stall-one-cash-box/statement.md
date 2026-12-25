At a village mela some stalls sell food and also run a ring game. Such a stall has two counters but **only one cash box**.

The class `CashBox` is written for you: it holds `long long cash`, and `CashBox(long long start)` puts `start` rupees in it (with no argument, 0). **Write three classes.**

- `FoodCounter` is a `CashBox`. `void sell(long long price, long long qty)` adds `price * qty` to the cash and `qty` to `plates`.
- `GameCounter` is a `CashBox`. `bool play(long long fee, long long prize)` first takes the fee into the cash and adds 1 to `games`. Then, if the cash is at least `prize`, it pays the prize out and returns `true`. Else it pays nothing and returns `false`. A prize of 0 is a lost throw.
- `ComboStall` is both counters. `ComboStall(long long start)` opens its one box with `start` rupees.

`FoodCounter` and `GameCounter` need a public `long long` member `plates` and `games`, starting at 0. The program calls `sell` through a `FoodCounter&`, `play` through a `GameCounter&`, and reads `cash` through both.
