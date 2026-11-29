It is Diwali night in Tara's lane. The `n` houses stand in **one straight row**, and every house is bursting crackers. For each house we know how loud it is.

A house does not count its own crackers as "noise". The noise at a house is what comes from its **two neighbours**: the house on its left and the house on its right.

**For every house, print the loudness of its left neighbour plus the loudness of its right neighbour.**

The first house has no left neighbour, and the last house has no right neighbour. **A neighbour that does not exist counts as `0`.** So if there is only 1 house, its noise is `0`.

Write the function `neighbourSum(a)`. It gets the array `a` of loudness values and returns a new array of the same size, where box `i` holds the noise at house `i + 1`. The program around it reads the input and prints the array your function returns, on one line with single spaces.
