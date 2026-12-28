A bus ticket app in Kochi tries several **alarm rules** on the same old payments. One rule rings for night payments, another for new phones, and so on. We know which payments were really fraud. How good is each rule?

For one rule, count three things:

- **rings**: payments where the rule rang,
- **frauds**: payments that were really fraud,
- **caught**: payments where the rule rang and it really was fraud.

From these come three scores:

$$\text{precision} = \frac{\text{caught}}{\text{rings}} \qquad \text{recall} = \frac{\text{caught}}{\text{frauds}}$$

$$F_1 = \frac{2 \cdot \text{precision} \cdot \text{recall}}{\text{precision} + \text{recall}}$$

Precision says how far you can trust a ring. Recall says how much of the fraud was caught. $F_1$ joins the two, and it is high only when both are high.

A score whose bottom number is 0 is **0**: the precision of a rule that never rings, the recall when there is no fraud at all, and $F_1$ when precision and recall are both 0.

**Write `alarm_report(alarms, truth)`.** `alarms` is a table of 0 and 1 with one **row for each rule** and one **column for each payment**; 1 means the rule rang. `truth` is a 1-D array of 0 and 1 with one value for each payment; 1 means fraud. Return a float table with one row for each rule and 3 columns: precision, recall, $F_1$. Do not change the inputs.

The program around your function reads the cases and prints the scores.
