Apply min-p filtering to word scores: count the words that survive, and find the lowest temperature at which enough survive.

At a temperature $T > 0$ the chance of word $i$ with score $s_i$ is

$$q_i(T) = \frac{\exp(s_i / T)}{\sum_j \exp(s_j / T)}$$

A **floor** $m$ with $0 < m \le 1$ throws out the weak words: word $i$ survives when its chance is **at least** $m$ times the chance of the best word,

$$q_i(T) \ge m \cdot \max_j q_j(T)$$

Setting number `r` has a temperature `temps[r]`, a floor `floors[r]` and a wanted count `needs[r]`. Give two answers for it:

- how many words survive at that temperature and floor;
- the **lowest temperature** at which at least `needs[r]` words survive with that floor. This one does not depend on `temps[r]`. If enough words survive at every temperature above 0, the answer is `0`. If they do at no temperature, the answer is `-1`.

**Write `floor_survivors(scores, temps, floors, needs)`.** All four are 1-D arrays; `needs` holds whole numbers. Return the array of counts and the array of lowest temperatures. Do not change the inputs. There are too many settings to work out all the chances for each one.

The program around your function reads the cases and prints the results.
