Return precision, recall and F1 for every alarm rule.

For one rule count **rings** (payments it rang), **frauds** (really fraud) and **caught** (rang and fraud):

$$\text{precision} = \frac{\text{caught}}{\text{rings}} \qquad \text{recall} = \frac{\text{caught}}{\text{frauds}}$$

$$F_1 = \frac{2 \cdot \text{precision} \cdot \text{recall}}{\text{precision} + \text{recall}}$$

A score with bottom number 0 is **0**: precision of a rule that never rings, recall with no fraud, and $F_1$ when precision and recall are both 0.

**Write `alarm_report(alarms, truth)`.** `alarms` is a 0/1 table, one **row per rule**, one **column per payment** (1: rang). `truth` is a 1-D 0/1 array (1: fraud).

**Return a float table, one row per rule, 3 columns: precision, recall, $F_1$.** Do not change the inputs. The surrounding program reads the cases and prints the scores.
