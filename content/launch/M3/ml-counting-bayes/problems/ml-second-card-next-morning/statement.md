In the dengue season a clinic gives a patient a fresh test card every morning. A card is not perfect, so one result proves little. The clinic wants the chance of illness after **all** the cards so far.

The clinic knows three numbers, each strictly between 0 and 1:

- `prior`: the chance that a patient is ill, before any card;
- `hit`: the chance that a card is positive when the patient is ill;
- `wrong`: the chance that a card is positive when the patient is healthy.

A patient is ill on all the mornings or healthy on all of them. Once we know which, the cards are independent of each other.

**Write `after_cards(prior, hit, wrong, cards, positives)`.** `cards` and `positives` are 1-D whole number arrays of the same length: patient `i` has used `cards[i]` cards and `positives[i]` of them were positive. Return two float arrays of that length:

1. the chance that the patient is ill, given these cards;
2. the chance that the patient's **next** card is positive, given these cards.

A patient may have no card yet, or a million. The answers must stay right in both cases. Do not change the inputs.

The program around your function reads the cases and prints the results.
