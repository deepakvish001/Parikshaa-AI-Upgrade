A railway line starts at the main junction. At every station the track splits into at most two tracks, left and right, and each leads to one more station. A station with no track going onward is an **end station**. Each station has some passengers waiting.

From a station, a train only goes onward, never back towards the junction. The **run** of a station is the number of stops from it to the **farthest** end station it can reach. An end station has run 0.

**Add up the passengers at all stations whose run is exactly `k`.** If no station has that run, the total is 0.

Write the function `shortTotal(root, k)` (in Python and C: `short_total`) that returns this total. `root` is the top node; the tree is already built for you from the input.
