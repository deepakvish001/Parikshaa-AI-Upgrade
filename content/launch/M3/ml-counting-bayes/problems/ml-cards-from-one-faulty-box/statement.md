Given several test results from one box that may be faulty as a whole, find the true chances and the naive one.

Each patient's cards all come from one sealed box.

- `prior`: chance the patient is ill;
- `hit`: in a good box, chance of a positive card for an ill patient;
- `wrong`: in a good box, chance of a positive card for a healthy patient;
- `bad`: chance the box is faulty, the same for ill and healthy;
- `stuck`: in a faulty box, chance of a positive card, whoever the patient (1 means every card positive, 0 none).

Given the patient's state **and** the box's state, cards are independent.

A careless doctor treats all cards as independent with the average rate:

$$\text{avg}_{\text{ill}} = \text{bad} \cdot \text{stuck} + (1 - \text{bad}) \cdot \text{hit}$$

$$\text{avg}_{\text{healthy}} = \text{bad} \cdot \text{stuck} + (1 - \text{bad}) \cdot \text{wrong}$$

**Write `one_box(prior, hit, wrong, bad, stuck, cards, positives)`.** The first five are floats. `cards`, `positives` are 1-D whole number arrays: patient `i` used `cards[i]` cards, `positives[i]` positive.

**Return three float arrays, one value per patient:**

1. the true chance the patient is ill, given the cards;
2. the chance the box is faulty, given the cards;
3. the careless doctor's chance of illness.

A patient can have up to a million cards. Do not change the inputs. The surrounding program reads the cases and prints the results.
