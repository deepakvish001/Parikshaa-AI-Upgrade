Many problems ask you to split 2m items into m pairs and make the worst pair as good as possible. Sort first. The best pairing then usually has 1 of 2 shapes.

| goal | rule after sorting | pairs for `58 61 66 74 83 90` |
|---|---|---|
| the largest **difference** inside a pair as small as possible | neighbours: (a0, a1), (a2, a3), … | (58,61) (66,74) (83,90): largest gap 8 |
| the largest **total** of a pair as small as possible | outside-in: smallest with largest, (a0, a[n-1]), (a1, a[n-2]), … | (58,90) (61,83) (66,74): largest total 148 |

**Why neighbours work for the gap.** Take a best pairing in which the smallest item a0 is not with a1. Say a0 is with x, and a1 is with y. Swap partners to get (a0, a1) and (x, y). The gap a1 - a0 is at most x - a0, because x ≥ a1. The gap between x and y is at most the bigger of x - a0 and y - a1, because both x and y are at least a1. So the worst gap does not grow. Do the same for the rest, and you reach the neighbour pairing without ever making it worse. This way of proving a greedy rule, "swap 2 choices and show it is never worse", is an **exchange argument**. You will use it again in the greedy chapter.

**Why outside-in works for the total.** Take a best pairing in which the largest item L is with p, and the smallest a0 is with q. Swap partners to get (L, a0) and (p, q). L + a0 ≤ L + p, because a0 is the smallest. p + q ≤ p + L, because L is the largest. So the worst total does not grow, and the same step works for the rest.

**Worked example 3.** 6 wrestlers in a Lucknow akhada weigh `61 74 58 90 66 83` kg. Sorted, that is `58 61 66 74 83 90`. The neighbour rule gives practice partners with a largest gap of 8 kg. The outside-in rule puts 2 wrestlers on each rickshaw with a largest total of 148 kg. Then a brute force tries all 15 ways to pair 6 people and finds the same 2 best values. Each rule is bad at the other goal: neighbours give a largest total of 173, and outside-in gives a largest gap of 32.

> **Note:** 2m people can be paired in 1 · 3 · 5 · … · (2m - 1) ways. For 6 people that is 15, but for 20 people it is 654729075. The brute force is only a check on tiny inputs; the sorted rule is O(n log n).
