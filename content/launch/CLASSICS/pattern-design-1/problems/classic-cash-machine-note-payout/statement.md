The cash machine at the bus stand holds notes of `m` fixed values. The bank staff put notes into it, and people take money out. To pay an amount, the machine follows one fixed rule. It starts with the **largest** note value and takes as many of those notes as it can: not more than it holds, and not more than fit in what is still to be paid. Then it does the same with the next smaller value, and so on.

**If this rule pays the amount exactly, the machine gives those notes and they leave its stock. If something is still left to pay, it refuses, and its stock does not change.** The machine never goes back to try another mix.

Write `deposit(counts)`, which adds notes, and `withdraw(amount)`, which returns how many notes of each value are given.
