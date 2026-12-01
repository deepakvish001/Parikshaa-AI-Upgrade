The 4 worked examples sit in the sections they teach. Here they are side by side with the 2 extra programs, so you can pick 1 and run it again.

| program | section | what it does | what it shows |
|---|---|---|---|
| example 1: parcels | mask = subset | builds all 32 subset sums of 5 parcels 2 ways and lists the 3 subsets of 16 kg | a mask is a subset, `sum[m ^ low] + w[i]` is 1 step per mask |
| example 2: submasks | enumerating submasks | lists the 8 submasks of 13 and the supermasks of 5, and counts the double loop | `(s - 1) & m`, the empty submask, 3^k steps |
| example 3: ticket codes | prefix XOR | prints f(n) for n = 0 to 11 and finds the longest stretch with XOR 0 | the period 4 pattern, a stretch as a pair of prefixes |
| example 4: pair sums | each bit on its own | sums the AND and the OR of all 15 pairs of 6 values, 1 bit at a time | `ones * (ones - 1) / 2`, counting the opposite, 64-bit totals |
| the sensor program | greedy from the high bit | builds the largest AND of a stretch of at least 3 days | try `ans \| (1 << b)`, keep or drop |
| the Gray program | Gray code | prints the Gray order for 3 bits and checks it up to 16 bits | `i ^ (i >> 1)`, 1 bit per step, the way back |

Each program also checks its fast answer against a slow, obvious one, such as a loop over all pairs or all stretches. If you change a program and that check says `no`, your change broke the idea. Find out why before you read on.

**Guess first.** In example 1, which subsets weigh 11 kg? The complements of the 16 kg ones, since all 5 weigh 27: {4, 7}, {2, 9} and {4, 2, 5}. In example 2, how many submasks does 10 = `1010` have, and in what order? 4: 10, 8, 2 and 0. In example 3, what is f(12)? 12 mod 4 = 0, so 12. In example 4, what is the sum of XOR over all pairs? At each bit it is ones · zeros: 8 + 9 · 2 + 8 · 4 + 9 · 8 = 130.

**Change them.** In example 1, set the target to 27 and you get 1 subset, the full set, mask 31. Add a 6th parcel of 3 kg: there are now 64 masks, and way 1 takes 6 · 64 = 384 steps. In the sensor program, set L = 1: the answer becomes the largest single value, 63. Set L = 10: it becomes the AND of all 10 days, which is 12. In example 3, change the last code from 6 to 4: the last prefix value becomes 6, equal to px[2], so positions 3 to 9 now also have XOR 0. The longest length is still 7, and the program keeps the first one it finds, positions 1 to 7.
