Add up the passengers at all stations whose run is exactly `k`.

- Stations form a binary tree from the main junction: at most a left and a right track leave a station.
- A station with no track going onward is an **end station**.
- The **run** of a station is the number of stops from it to the **farthest** end station it can reach, going only away from the junction. An end station has run 0.

**Return the total passengers at stations with run `k`.** If there is none, the total is 0.

Write the function `shortTotal(root, k)` (in Python and C: `short_total`). `root` is the top node; the tree is built for you.
