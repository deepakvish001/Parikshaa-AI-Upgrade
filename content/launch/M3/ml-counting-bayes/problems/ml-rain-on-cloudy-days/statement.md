A farmer writes two marks in his diary each day of the monsoon: was the morning cloudy (1) or not (0), and did it rain that day (1) or not (0).

He asks two questions that sound alike:

1. Of the **cloudy** days, what share had rain?
2. Of the **rainy** days, what share was cloudy?

A chance that looks only at the days where something is known to be true is a **conditional** chance. It is written $P(\text{rain} \mid \text{cloud})$ and read "the chance of rain, given cloud". From a diary it is

$$P(\text{rain} \mid \text{cloud}) = \frac{\text{days with cloud and rain}}{\text{days with cloud}}$$

and $P(\text{cloud} \mid \text{rain})$ is the same with the two words exchanged.

**Write `rain_and_cloud(cloud, rain)`.** Both arguments are 1-D NumPy arrays of 0 and 1, of the same length; place `i` in both is the same day. Return two numbers: first $P(\text{rain} \mid \text{cloud})$, then $P(\text{cloud} \mid \text{rain})$.

If the diary has no cloudy day, the first number cannot be found: return `-1.0` for it. If it has no rainy day, return `-1.0` for the second.

The program around your function reads the cases and prints the results.
