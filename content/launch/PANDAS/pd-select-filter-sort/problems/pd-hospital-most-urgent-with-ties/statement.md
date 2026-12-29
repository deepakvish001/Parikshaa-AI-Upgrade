Pick the `k` most urgent patients, **and also everyone who is as urgent as the last one picked**.

**Write `most_urgent(patients, k)`.** `patients` is a table with the columns `name` and `urgency`. The rows are in the order the patients arrived.

**Return the rows** of the `k` patients with the highest `urgency`, together with every other patient whose `urgency` equals the lowest one among those `k`. Order: higher `urgency` first; equal urgency in arrival order. If there are `k` patients or fewer, return all of them in this order.
