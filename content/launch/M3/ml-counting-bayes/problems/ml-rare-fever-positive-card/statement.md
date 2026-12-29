For each village, find the chance of illness after a red card and after a white card.

A card turns red (**positive**) or stays white. Per village:

- `ill`: share of people with the fever;
- `hit`: chance of red for an ill person;
- `alarm`: chance of red for a **healthy** person.

One random person uses the card once. Find:

1. $P(\text{ill} \mid \text{red})$
2. $P(\text{ill} \mid \text{white})$

**Write `after_card(ill, hit, alarm)`.** All three are 1-D float arrays of length `n`, one entry per village.

**Return two 1-D float arrays of length `n`:** the first chance for every village, then the second.

A colour that cannot appear (its total chance is exactly 0, e.g. nobody ill and `alarm` 0 means no red) makes the chance meaningless: put `-1.0` there.

The surrounding program reads the cases and prints the results.
