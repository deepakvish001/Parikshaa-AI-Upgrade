The people of a flat share their bills. Each member has a **balance** in rupees: positive means the others owe this member, negative means this member owes. A new member starts at `0`. Members join one after another, and this **joining order** matters below.

**Run the commands in order and print one line for each.** The starter reads them and calls your class `Kitty`.

- `ADD name`: the person joins. Print `OK`, or `ERROR exists` if the name is already a member.
- `BILL payer amount k m1 ... mk`: `payer` paid `amount` rupees for the `k` listed people (the payer may or may not be in the list). If the payer or any listed name is not a member, print `ERROR unknown`. Else, if a name is listed twice, print `ERROR repeat`. Else the payer's balance goes up by `amount`, and each listed person's balance goes down by their **share**. Every share is `amount` divided by `k`, rounded down. The `amount mod k` spare rupees go one each to the listed people who have **carried the fewest spare rupees so far**; among equals, those who joined earlier. A person who takes a spare rupee has now carried one more. Print `BILL id` and the `k` shares in the listed order. `id` is `1, 2, 3, ...` for successful bills only.
- `CANCEL id`: undo that bill completely: every balance change and every carried spare rupee of it. Print `OK`, or `ERROR no_bill` if there is no such bill or it is already cancelled. Ids are never used again.
- `PAY a b x`: `a` hands `x` rupees to `b`, so `a`'s balance goes up by `x` and `b`'s goes down by `x`. If either name is not a member, print `ERROR unknown`. It is allowed only if `a` and `b` differ, `a` owes at least `x`, and `b` is owed at least `x`; else print `ERROR not_allowed`. If allowed, print `OK`. A later `CANCEL` does not undo a payment.
- `BALANCE name`: print the balance, or `ERROR unknown`.
- `TOP`: print the member who owes the most and how much they owe (a positive number). Among equals, the one who joined earlier. If nobody owes, print `NONE`.
