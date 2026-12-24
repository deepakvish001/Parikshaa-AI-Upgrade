A railway line starts at the main junction. At every station the track splits into at most two tracks, left and right, and each leads to one more station. Each station has some passengers waiting.

The railway wants to send extra coaches. **Add up the passengers at all stations that are exactly `k` stops from the main junction.** The junction itself is 0 stops away, and the stations next to it are 1 stop away. If no station is that far, the total is 0.

Write the function `passengersAt(root, k)` (in Python and C: `passengers_at`) that returns the total number of passengers. `root` is the top node; the tree is already built for you from the input.
