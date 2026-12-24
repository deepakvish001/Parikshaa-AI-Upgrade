A telecom company has put up `n` towers in a district. At first no tower is linked, so every tower is a network of its own. The team then lays cables one by one. Each cable links two towers, and linked towers (directly or through other towers) form one **network**.

The manager wants a progress report. **After every cable, print how many separate networks there are.** A cable between two towers that are already in one network changes nothing.

Write the function `networkCounts(n, cables)` (in Python and C: `network_counts`) that returns one number for each cable.
