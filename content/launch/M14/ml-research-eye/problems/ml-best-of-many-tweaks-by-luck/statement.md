A team in Indore finds potholes in road photos. It tried `m` tweaks of its base model and now shows only the best one. How much of that win is luck, and which tweaks stay better after counting how many were tried?

### The runs

The base and every tweak were run with the same `n` seeds. A score is the number of test photos that were right. For tweak $j$ and seed $i$, the difference $d_{ji}$ is the tweak's score minus the base's score with that seed. The **total** of tweak $j$ is the sum of its $n$ differences.

### The worlds

If a tweak changes nothing, a seed's difference could as well have had the other sign. So look at all $2^n$ **worlds**. A world gives each seed a sign, $+1$ or $-1$, and multiplies the differences of that seed by it, **for all tweaks together**. The world with only $+1$ is the real one, and it counts like every other.

### What to report

- **Luck**: the largest total of a world, averaged over all worlds, divided by $n$. **Best**: the largest real total, divided by $n$.
- **Own count** of tweak $j$: the worlds where the total of $j$ is at least its real total.
- **Full count** of tweak $j$: the worlds where the largest total over all tweaks is at least the real total of $j$.
- **Step count**: put the tweaks in falling order of their real totals. For the tweak at place $i$, count the worlds where the largest total over the tweaks at places $i, i+1, \dots, m$ is at least its real total. If the tweak at the place before has a larger step count, take that one instead.

Tweaks with equal real totals may stand in any order: the step counts come out the same. A count divided by $2^n$ is a one-sided p-value: large totals speak for the tweak, very negative ones do not.

**Write two functions**, the second using the first:

- `world_totals(base, scores)` returns an integer-valued array of shape `(2**n, m)`: the total of every tweak in every world. Row 0 is the real world; the order of the others is free.
- `lucky_best(base, scores)` returns luck, best, and three arrays with `m` counts each, in the input order of the tweaks: own, full, step.

`base` is a 1-D integer array of length `n`, `scores` an integer array of shape `(m, n)`. Do not change the inputs. The program around your functions reads the cases and prints the results.
