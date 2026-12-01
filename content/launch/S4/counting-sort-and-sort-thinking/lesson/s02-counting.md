**The plain version.** The marks are whole numbers from 0 to MAXV. Make an array `cnt` of size MAXV + 1, filled with 0. Read each mark m and do `cnt[m]++`. Then go through v = 0, 1, …, MAXV and print v exactly `cnt[v]` times. The output is sorted because v only goes up.

- Time: 1 pass over the n values, then 1 pass over the K = MAXV + 1 possible values: O(n + K).
- Memory: O(K) for the count array.
- No comparisons at all, so the n log n limit for comparison sorts does not apply.

**Worked example 1, part A.** 12 marks out of 10: `7 3 10 7 0 5 3 7 9 5 10 3`. The count array is `1 0 0 3 0 2 0 3 0 1 2`: one 0, three 3s, two 5s, three 7s, one 9 and two 10s. Writing each value out that many times gives `0 3 3 3 5 5 7 7 7 9 10 10`.

**The stable version.** The plain version rebuilds the values from the counts, so it works only when the value is the whole item. To sort **records** by a small key, like students by house or parcels by zone, you need to know where each key's block starts in the output:

1. Count: `c[k]` = how many records have key k.
2. Prefix sums: `start[0] = 0` and `start[k] = start[k - 1] + c[k - 1]`. Key k fills the places `start[k]` to `start[k] + c[k] - 1`.
3. Place: go through the records **left to right**. Put record i at place `start[key[i]]`, then add 1 to `start[key[i]]`.

The records are read left to right, and each key's block fills left to right. So 2 records with the same key come out in input order. That is what **stable** means, and radix sort needs it later in this chapter.

**Worked example 1, part B.** 8 students are in houses 0 to 3. The counts are `3 1 3 1`, so the starts are `0 3 4 7`: house 0 fills places 0 to 2, house 1 place 3, house 2 places 4 to 6, and house 3 place 7. Bilal, Esha and Harsh are in house 0, and they come out in that order, the order of the input.

| values | use counting sort? |
|---|---|
| 0 to 100, n = 10^6 | yes: about 10^6 + 101 steps |
| -500 to 500 | yes, after a shift: use `v + 500` as the index |
| up to 10^9 | no: the count array needs 10^9 + 1 cells, about 4 GB |
| up to 10^9, but few distinct | sort them, or compress the values first |

> **Note:** For values from L to R, use the index `v - L` in an array of size R - L + 1, and turn index j back into the value j + L. Without the shift, a negative value reads outside the array.
