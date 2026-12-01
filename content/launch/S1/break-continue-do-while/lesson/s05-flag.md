A **flag** is a `bool` (C++) or `boolean` (Java) variable that remembers one fact while a loop runs, usually "have we found it yet?". The pattern has three steps:

1. **Before the loop**, set the flag to the answer you would give if nothing is found: `isPrime = true` means "no divisor found yet".
2. **Inside the loop**, when you find the thing, change the flag (`isPrime = false`) and usually `break`, because one divisor is enough.
3. **After the loop**, look at the flag and print the answer.

Example 4, in the dry run below, checks this way if n is prime. The most common mistake is to decide inside the loop:

```text
for each d: if n % d == 0 print "not prime", else print "prime"
```

For 35 it says "prime" at d = 2, only because 2 does not divide 35. One d proves nothing; only after **every** d has failed can you say "prime". The flag waits for that.

Without `break` the flag gives the same answer; `break` only saves time. For an even n near 10^9 it stops after 1 round instead of running about n rounds.
