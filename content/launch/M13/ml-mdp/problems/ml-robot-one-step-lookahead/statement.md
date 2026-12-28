At the school fair a small robot carries samosa trays from spot to spot. The world it lives in has five parts:

- **states**: the spots, numbered from 0;
- **actions**: at every spot it can choose one of the same `A` lanes;
- **chances**: from spot $s$ with lane $a$ it lands on spot $s'$ with chance $P_{s,a,s'}$, because the crowd may push it aside;
- **rewards**: that trip pays $R_{s,a,s'}$ points, and a bump costs points;
- **discount** $\gamma$: a point after this trip counts only $\gamma$ points now.

Some spots are **home**: there the day is over and nothing is earned any more. A table `V` says how many points each spot is thought to be worth from there on. The worth of a choice is the average, over the places it may land on, of the trip's points plus the discounted worth of the landing spot:

$$Q_{s,a} = \sum_{s'} P_{s,a,s'} \left( R_{s,a,s'} + \gamma\, V_{s'} \right)$$

**Write `look_ahead(P, R, V, home, gamma)`.** `P` and `R` have shape `(S, A, S)`, `V` shape `(S,)`, and `home` is an array of 0 and 1 with a 1 for a home spot. Return `Q` with shape `(S, A)`. Two rules for home:

- a home spot counts as worth 0, whatever `V` says about it;
- every entry of `Q` in the row of a home spot is 0, whatever `P` and `R` say.

Do not change the inputs. The program around your function reads the cases and prints the results.
