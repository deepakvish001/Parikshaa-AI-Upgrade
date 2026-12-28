A mela has `k` laddoo counters. Farhan eats one laddoo in every round and gives it marks from 0 to 10. He wants good laddoos now, but a counter he has tried only once or twice may be better than it looks.

**The marks.** `marks` has one row a counter. The laddoos of a counter come in a fixed order: his **first** visit to counter `a` gives `marks[a, 0]`, his second visit there gives `marks[a, 1]`, and so on, whatever the round is.

**How he chooses.** Rounds are numbered $t = 1, 2, \dots, T$.

- In rounds 1 to $k$ he visits counters 1 to $k$ once each, in order. If $T < k$, he simply stops after round $T$.
- In every later round he gives counter $a$ the hopeful score

$$H_a = m_a + c \sqrt{\frac{\ln t}{n_a}}$$

Here $m_a$ is the average of the marks he got at counter $a$ so far, $n_a$ is the number of his visits there so far, $t$ is the number of the round about to be played, $\ln$ is the natural log, and $c$ is how curious he is. He goes to the counter with the largest score. Scores that differ by at most `1e-9` are equal, and then the counter with the **smallest number** wins.

**Regret.** For each counter, add its first $T$ marks: that is what he would have got by staying there. The regret is the largest of these sums minus the marks he really got. It can be negative.

**Write `hopeful_visits(marks, c)`.** `marks` is an integer array of shape `(k, T)`. Return an array with the counter of every round, **counted from 0**, and the regret. The program around your function reads the cases, adds 1 to each counter and prints.
