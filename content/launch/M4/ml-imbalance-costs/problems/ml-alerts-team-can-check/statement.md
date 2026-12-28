A small bank in Jaipur scores every transfer: the higher the score, the more it looks like fraud. People then check the transfers by hand, but they can check at most `budget` of them **each day**.

On each day the team checks the `budget` transfers of **that day** with the highest scores. If scores are equal, the transfer with the smaller index is checked first. If a day has fewer transfers than `budget`, all of them are checked; the unused checks are lost, they do not move to another day.

A checked transfer that is fraud is **caught**. Over all days together, find

$$\text{precision} = \frac{\text{caught}}{\text{checked}} \qquad \text{recall} = \frac{\text{caught}}{\text{all frauds}} \qquad \text{saved} = \frac{\text{rupees of caught frauds}}{\text{rupees of all frauds}}$$

If there is no fraud at all, recall and saved are both `0`.

**Write `checked_by_team(day, score, fraud, amount, budget)`.** The first four are 1-D arrays with one entry for each transfer, in no special order: the days are mixed, and day numbers may have gaps. `fraud` holds 0 and 1. Return precision, recall and saved. Do not change the inputs. One case can have 30,000 transfers.

The program around your function reads the cases and prints the results.
