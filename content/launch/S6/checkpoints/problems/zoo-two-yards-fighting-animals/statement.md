A zoo has `n` animals and a list of `m` pairs that fight. Animals linked by a chain of fights form a **group**.

The zoo has two yards, **sunny** and **shade**. The two animals of a fighting pair must not be in the same yard. If a group cannot be placed like this, **all** its animals go to the vet. Every other animal goes into one of the two yards.

**Find the number of animals sent to the vet, and the largest number of animals that can be in the sunny yard.** There is no limit on the size of a yard.

Write the function `splitYards(n, fights)` (in Python and C: `split_yards`) that returns these two numbers.
