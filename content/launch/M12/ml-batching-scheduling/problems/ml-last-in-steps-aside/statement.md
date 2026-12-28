Nobody knows in advance how long a model's answer will be. So a server lets requests in while there is room **now**, and when the memory runs out it throws somebody out for a while. You simulate that server; everything runs on the CPU.

Request i arrives at the end of step `arrive[i]`, brings `prompt[i]` tokens and must write `need[i]` tokens. The arrivals never fall, and requests with a smaller index count as earlier. Memory holds `limit` tokens. A request that is **inside** holds `prompt[i]` plus the tokens it has written so far. Before every step 1, 2, 3, … two things happen, in this order:

1. **Out.** In this step everybody inside will write one token and needs one more place for it. While the places held plus one for each request inside are **more than** `limit`, the request inside with the **largest index** is thrown out: all its places become free and it goes to the **front** of the queue. The tokens it has written are not lost as text; only its notes in memory are.
2. **In.** While the request at the front of the queue has arrived (`arrive` is smaller than the number of this step) and fits, it enters. It fits if the places held, plus its own prompt and written tokens, plus one for each request inside (itself included) are at most `limit`. At the first one that has not arrived or does not fit, this stops.

Then the step runs: everybody inside writes one token. A request that has written all `need[i]` tokens is finished in this step, and its places are free from the next step on. Whoever comes back in must read its prompt **and** all its written tokens again; it still writes a token in that same step.

**Write `serve(arrive, prompt, need, limit)`.** It gets three 1-D whole-number arrays and a number. Return `(finish, thrown, again)`: an array with the step in which each request is finished, how many times somebody was thrown out, and how many tokens were read again (prompt plus written tokens, added over all returns). Every request fits when it is alone: `prompt[i] + need[i] ≤ limit`. Do not change the inputs.

The program around your function reads the cases and prints the results.
