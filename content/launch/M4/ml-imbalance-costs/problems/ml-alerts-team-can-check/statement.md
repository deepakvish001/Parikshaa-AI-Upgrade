Measure what a fraud team catches when it can check at most `budget` transfers **each day**, taking the highest scores first.

- On each day the team checks the `budget` transfers of **that day** with the highest scores. If scores are equal, the smaller index is checked first.
- If a day has fewer transfers than `budget`, all are checked; unused checks are lost, they do not move to another day.
- A checked transfer that is fraud is **caught**.

Over all days together:

$$\text{precision} = \frac{\text{caught}}{\text{checked}} \qquad \text{recall} = \frac{\text{caught}}{\text{all frauds}} \qquad \text{saved} = \frac{\text{rupees of caught frauds}}{\text{rupees of all frauds}}$$

If there is no fraud at all, recall and saved are both `0`.

**Write `checked_by_team(day, score, fraud, amount, budget)`.** The first four are 1-D arrays with one entry for each transfer, in no special order: the days are mixed, and day numbers may have gaps. `fraud` holds 0 and 1. **Return precision, recall and saved.** Do not change the inputs. One case can have 30,000 transfers.
