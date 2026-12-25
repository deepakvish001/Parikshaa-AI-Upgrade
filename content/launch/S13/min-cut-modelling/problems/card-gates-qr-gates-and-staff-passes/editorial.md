## Problem

**Choose card or QR for every station so that gates plus refunded passes cost the least.**

```text
Input           Output
4 2             13
5 3 6 2
2 4 3 6
2 3 7 3 1 2 3
4 5 9 2 2 4
```

The cheapest gates cost 10. With them the first company pays 3 for one card station, and the second pays 0. The total is 13. Moving station 2 to QR would save that 3, but costs 1 more for the gate and 4 for the second company.

## Understand The Problem

- A company always takes the cheapest of its three passes for the final gates.
- `p`, `q` and `r` belong to one company, not to the station.
- A list with one station never costs anything: the matching pass is free.

> **Note:** The stations and the passes are chosen together, so the gates that are cheapest alone may lose.

## Coming Up With The Solution

### Example 1: one company with three stations

Card prices are 10, 0, 0 and QR prices 0, 1, 1. The company has p = 9, q = 9 and r = 100. The cheapest gates cost 0, but then a pass costs 9. With QR everywhere the gates cost 2 and the QR pass is free. The answer is 2.

**Why this example?** No change of a single gate from the cheapest ones reaches it.

### Brute force

Trying all gates takes `2^n` rounds, hopeless for 400 stations.

### Optimal

Source side means card. Edge source to `i` costs `qr[i]`, edge `i` to sink costs `card[i]`. A company gets nodes A and B. Edges A to station cost `p`, edges station to B cost `q`, and edge B to A costs `r`. Both on the source side is the card pass, both on the sink side the QR pass, B on the source side with A on the sink side the double pass. The fourth state pays both station charges, so it never wins.

## Writing The Solution

Read the input, call `cheapestGates`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:card-gates-qr-gates-and-staff-run]]

The time complexity is O(V^2 · E) worst case for Dinic with V = n + 2m nodes, far less in practice and the extra space is O(n + m + sum of k).

Common mistake: turning the edge of `r` round. Then the double pass is free.

**Three plans need two nodes, and one of the four states is wasted.**
