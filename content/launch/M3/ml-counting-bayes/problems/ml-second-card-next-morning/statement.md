After several test cards, return the chance of illness and the chance that the next card is positive.

All numbers are strictly between 0 and 1:

- `prior`: chance of illness before any card;
- `hit`: chance of a positive card when ill;
- `wrong`: chance of a positive card when healthy.

A patient is ill on all mornings or healthy on all. Given which, cards are independent.

**Write `after_cards(prior, hit, wrong, cards, positives)`.** `cards`, `positives` are 1-D whole number arrays of one length: patient `i` used `cards[i]` cards, `positives[i]` positive.

**Return two float arrays of that length:**

1. the chance the patient is ill, given these cards;
2. the chance the **next** card is positive, given these cards.

A patient may have no card or a million; answers must stay right. Do not change the inputs. The surrounding program reads the cases and prints the results.
