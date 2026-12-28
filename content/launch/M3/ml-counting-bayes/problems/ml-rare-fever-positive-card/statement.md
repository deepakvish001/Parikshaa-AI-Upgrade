A clinic tests for a rare monsoon fever with a small card that turns red (**positive**) or stays white (**negative**). The card makes mistakes. For each village the clinic knows three numbers from 0 to 1:

- `ill`: the share of its people who have the fever;
- `hit`: the chance that the card turns red for an ill person;
- `alarm`: the chance that the card turns red for a **healthy** person.

One person is picked at random from the village, and the card is used once. The clinic wants two chances:

1. $P(\text{ill} \mid \text{red})$: the person is ill, given that the card turned red;
2. $P(\text{ill} \mid \text{white})$: the person is ill, given that the card stayed white.

**Write `after_card(ill, hit, alarm)`.** All three arguments are 1-D float arrays of length `n`, one place for each village. Return two 1-D float arrays of length `n`: the first chance for every village, then the second.

In some villages one of the colours can never appear at all: for example, nobody is ill and `alarm` is 0, so no card turns red. A chance given a colour that cannot appear has no meaning. Put `-1.0` in that place. A colour cannot appear exactly when its total chance is 0.

The program around your function reads the cases and prints the results.
