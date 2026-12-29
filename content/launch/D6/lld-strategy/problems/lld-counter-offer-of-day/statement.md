**Write the classes `NoOffer`, `FlatOff`, `PercentOff` and `Counter`**, so that a shop counter can change its offer at any time.

The interface `Offer` is given. It has one method, `priceAfter(total)`: what a customer pays for goods of `total` rupees.

- `NoOffer()`: the customer pays `total`.
- `FlatOff(amount)`: the customer pays `amount` less, but never less than `0`.
- `PercentOff(percent)`: `percent` % of `total` comes off. The part that comes off is rounded down.
- `Counter(offer)` has one offer at a time, and three methods:
  - `setOffer(offer)` puts another offer in place of the old one.
  - `bill(total)` returns what this customer pays with the offer of this moment.
  - `earned()` returns the sum of all that `bill` has returned at this counter, `0` before the first bill. A later change of offer does not change old bills.

The shop has two counters, and each has its own offer and its own earnings.

The program around your classes also has an offer of its own, `HalfAbove`. It gives it to your `Counter` like any other. So `Counter` must not ask which class an offer is.

In Python the methods are `price_after` and `set_offer`.
