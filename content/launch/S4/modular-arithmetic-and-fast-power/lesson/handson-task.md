A school paints flags for its sports day. A flag has n horizontal stripes, and each stripe gets 1 of k colours. Any 2 stripes next to each other must have different colours. Each query names n and k.

**For each query, print the number of different flags, modulo 1000000007.**

The input is q on the first line, then q lines with 2 numbers n and k each. 1 ≤ q ≤ 10^5, 1 ≤ n ≤ 10^18 and 1 ≤ k ≤ 10^18. Print q lines.

The top stripe has k choices, and every stripe below it has k − 1, since it must differ from the 1 above. So the answer is k · (k − 1)^(n − 1). For n = 3 and k = 3 that is 3 · 2 · 2 = 12. For n = 1 and k = 5 it is 5, and for n = 2 and k = 1 it is 0.

Use this chapter's tools. Write `powMod` with the iterative loop. Reduce k and k − 1 mod 1000000007 **before** you multiply: k can be 10^18, so `k * x` would overflow. Check that your program prints 0 for k = 1000000007 and n = 5, and 1 for k = 1000000008 and n = 1. The starter reads the input; replace the line that prints 0.
