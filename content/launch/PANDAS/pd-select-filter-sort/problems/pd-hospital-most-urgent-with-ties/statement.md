A hospital desk has a table `patients` with the columns `name` and `urgency`. The rows are in the order the patients arrived.

The doctor has time for `k` patients. **But nobody is left out who is as urgent as the last one called.**

**Write `most_urgent(patients, k)`.** Return the rows of the `k` patients with the highest `urgency`, together with every other patient whose `urgency` equals the lowest one among those `k`. Order: higher `urgency` first; equal urgency in arrival order. If there are `k` patients or fewer, return all of them in this order.
