On day `i`, exactly `i` students are in the hostel. The warden writes down **every** way to pick `k` of them as a committee, one list per way. On that day each list costs her `i` rupees, one cup of tea for every student in the hostel. Here `C(i, k)` is the number of ways to choose `k` students out of `i`, and it is `0` when `k > i`.

So day `i` costs `i · C(i, k)` rupees. You get `q` questions `(L, R, k)`.

**For each question, find the total cost of the days `L` to `R`, both included, modulo `1000000007`.**

Write the function `teaBills(queries)` (in Python and C: `tea_bills`) that returns the answers in order.
