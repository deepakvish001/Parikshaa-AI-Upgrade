Asha runs a cycle stand at a railway station in Pune. She has 50 tokens, numbered 1 to 50. At night she counts the tokens that came back. One number is missing, and one came back twice, because a boy copied it. Which numbers are they?

The easy way uses a second array of 50 counters: O(n) extra memory. Can we do it with the token array alone and a few variables?

Yes. The array has n places, and the values are 1 to n. So value v has a natural seat: index v - 1. The array can be its own hash table. This chapter is about such tricks. They work **in place**, with O(1) extra memory:

- **Index as hash:** send each value to its seat (cyclic sort).
- **Marking:** flip a sign, or add n, to note "seen".
- **Three-colour partition:** sort 0s, 1s and 2s in 1 pass.
- **Majority vote:** find a value that fills more than half, with 2 variables.
- **Floyd's cycle walk:** find a repeated value without changing the array.

One honest point: a judge cannot tell O(1) extra memory from O(n) extra memory when both fit the limit. So these tricks matter most in interviews, where "now do it in O(1) space" is a common follow-up, and under tight memory limits.

> **Note:** "O(1) extra space" never counts the input array itself. It counts what you add next to it.
