The annual fest of a school in Lucknow is tomorrow, and the time has changed. Anjali, the fest head, is person 1. Every other volunteer has exactly one senior, and following seniors from anyone always leads up to Anjali.

The news travels by phone like this. When a person gets the call, she calls her juniors one by one, **in increasing order of their numbers**. But she calls the next junior only after the junior she just called has finished **all** of her own calls, down the whole chain. So the news goes as deep as it can before it moves on to the next junior.

You get the senior of every person from 2 to `n`. **Print all `n` people in the order in which they get the call, starting with Anjali.**

Write a function `callOrder(n, kids)` (in Python and C: `call_order`), where `kids[v]` is the list of juniors of `v` in increasing order. The chain of seniors can be `10^5` people long, so a recursive function can run out of call stack. **Use your own stack instead of recursion.**

Note that a senior can have a larger number than her junior: numbers are just names.
