Ritu has tokens for `T` rounds at a row of `k` ring-toss stalls. Each stall gives a prize with its own hidden chance. For each stall she keeps a **belief** made of two whole numbers: $a$ grows by 1 with every win there, $b$ grows by 1 with every loss there. They start at given values of at least 1.

**One round.** From its belief, each stall gets a random number, its **draw**. She plays the stall with the largest draw. If two draws are equal, the stall with the **smallest number** wins. Then only the stall she played changes its $a$ or $b$.

**Making a draw.** A stall with belief $(a, b)$ takes the next $a + b - 1$ numbers of the list `u` and its draw is the **$a$-th smallest** of them. This follows exactly the belief curve

$$p(x) \propto x^{a-1} (1 - x)^{b-1}, \quad 0 < x < 1$$

where $x$ is a possible chance of winning at that stall.

**Using up `u`.** Nothing is used twice. In each round stall 1 takes its numbers first, then stall 2, and so on to stall `k`; the next round goes on from there. The list has exactly as many numbers as `T` rounds need.

**The result of a play** in round `t` at stall `i` is `win[t, i]`: 1 for a prize, 0 for none. The other values of that row are what she did not see; they must not change any belief.

**Write `play_by_belief(a, b, win, u)`.** `a` and `b` are integer arrays of length `k`, `win` has shape `(T, k)`, `u` is a 1-D float array. Return an array with the stall of every round, **counted from 0**, and an array with the final average belief $a / (a + b)$ of every stall. Do not change the inputs. The program around your function adds 1 to the stalls and prints.
