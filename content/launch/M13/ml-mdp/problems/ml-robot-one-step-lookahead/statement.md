Given the transition chances, rewards and a table of state values, compute $Q$ for every state and action.

**Write `look_ahead(P, R, V, home, gamma)`.** `P` and `R` have shape `(S, A, S)`, `V` shape `(S,)`, `home` is an array of 0 and 1 with 1 for a home spot (the day is over there). From spot $s$ with lane $a$ the robot lands on $s'$ with chance $P_{s,a,s'}$ and earns $R_{s,a,s'}$. $\gamma$ is the discount.

$$Q_{s,a} = \sum_{s'} P_{s,a,s'} \left( R_{s,a,s'} + \gamma\, V_{s'} \right)$$

**Return `Q`, shape `(S, A)`.** Two rules:

- a home spot counts as worth 0, whatever `V` says;
- every entry of `Q` in a home spot's row is 0, whatever `P` and `R` say.

Do not change the inputs.
