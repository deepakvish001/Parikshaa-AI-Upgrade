A language model keeps notes in memory for every token of every request it is working on. The memory holds `limit` tokens. All of this is simulated on the CPU.

A **running** request i holds `held[i]` tokens now and will write `left[i]` more. A **waiting** request j would enter with its prompt, `prompt[j]` tokens, and then write `need[j]` tokens. From now on time runs in steps 1, 2, 3, …:

- in each step every request inside writes one token, so it holds one token more;
- a request that writes its last token in step s still holds everything **during** step s, and nothing from step s + 1 on.

So a request with `h` tokens now and `r` to write holds $h + s$ tokens in step $s \le r$, and 0 later. The **peak** is the largest sum over all requests inside, over all steps:

$$\text{peak} = \max_{s \ge 1} \sum_{i:\ r_i \ge s} (h_i + s)$$

Requests are let in **now**, before step 1, in the order of the queue. The next one enters if the peak, with it and all those inside, is **at most** `limit`. At the first one that does not fit the door closes: nobody behind it enters, even if they would fit.

**Write `let_in(held, left, prompt, need, limit)`.** The first four are 1-D whole-number arrays (`held` and `left` may be empty). Return three whole numbers: how many enter, the peak afterwards, and the **earliest** step in which that peak is reached. If the running requests alone pass the limit, nobody enters. If nobody is inside at the end, the peak and the step are 0. Do not change the inputs.

The program around your function reads the cases and prints the results.
