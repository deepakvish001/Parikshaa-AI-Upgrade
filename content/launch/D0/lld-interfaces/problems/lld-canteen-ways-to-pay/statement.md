**Write the classes `Cash`, `Upi`, `Khata` and `Counter`**, so that a canteen counter can take money in any way there is.

The interface `PayMethod` is given:

- `pay(amount)`: tries to pay `amount` rupees. It returns true when paid. It returns false when refused, and then nothing changes.
- `left()`: how many rupees this method can still give.

Your three ways to pay:

- `Cash(inHand)`: pays when the cash in hand is at least `amount`.
- `Upi(balance, limit)`: pays when the balance is at least `amount` **and** `amount` is not more than `limit`. The limit is for one payment. `left()` is the balance.
- `Khata(limit)`: the student pays later. It pays while all that is owed, with this bill, is not more than `limit`. `left()` is `limit` minus what is owed.

`Counter()` has three methods:

- `collect(amount, method)`: asks the method to pay, and returns its answer.
- `taken()`: the sum of all bills that were paid here, by any method.
- `refused()`: how many bills were refused here.

The program around your classes has a fourth way of its own, `Coupons`, and gives it to your `Counter`. So `Counter` must not ask which class a method is.
