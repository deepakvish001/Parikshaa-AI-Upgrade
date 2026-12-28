At a village camp each patient gets one sealed box of test cards, and all cards of that patient come from it. In the monsoon some boxes got wet. A wet box is **faulty as a whole**: none of its cards looks at the patient any more.

Five numbers describe the camp:

- `prior`: the chance that a patient is ill;
- `hit`: in a good box, the chance that a card is positive for an ill patient;
- `wrong`: in a good box, the chance that a card is positive for a healthy patient;
- `bad`: the chance that a box is faulty, the same for ill and healthy patients;
- `stuck`: in a faulty box, the chance that a card is positive, whoever the patient is. With `stuck` = 1 every card shows positive, with `stuck` = 0 none does.

Once we know the state of the patient **and** of the box, the cards are independent.

A careless doctor forgets that the cards share a box. He uses the average chance that one card is positive, and treats all cards as independent with it:

$$\text{avg}_{\text{ill}} = \text{bad} \cdot \text{stuck} + (1 - \text{bad}) \cdot \text{hit}$$

$$\text{avg}_{\text{healthy}} = \text{bad} \cdot \text{stuck} + (1 - \text{bad}) \cdot \text{wrong}$$

**Write `one_box(prior, hit, wrong, bad, stuck, cards, positives)`.** The first five are floats. `cards` and `positives` are 1-D whole number arrays: patient `i` used `cards[i]` cards, and `positives[i]` of them were positive. Return three float arrays with one value a patient:

1. the true chance that the patient is ill, given the cards;
2. the chance that the box is faulty, given the cards;
3. the chance of illness that the careless doctor finds.

A patient can have up to a million cards. Do not change the inputs. The program around your function reads the cases and prints the results.
