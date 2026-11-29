Ravi drives an auto rickshaw in Pune. His meter follows the city's fare card, and today he wants to check the meter with his own program. The fare card has three rules:

- The **base fare is 30 rupees**. It covers the first **1500 metres** of the ride.
- After the first 1500 metres, **every started kilometre costs 15 rupees**. A kilometre is 1000 metres. Even 1 metre into a new kilometre counts as a full kilometre.
- **Waiting is free for the first 5 minutes.** Every waiting minute after the fifth costs **1 rupee**.

So a ride of 1501 metres pays 30 + 15 = 45 rupees before waiting, and a ride of exactly 2500 metres also pays 45.

You get `t` rides. Each ride has a distance `d` in metres and a waiting time `w` in minutes. **Print the fare of every ride.**

Write it with two functions:

- `fareOf(d, w)` returns the fare of one ride;
- `rideFares(dist, wait)` gets the array of distances and the array of waiting times and returns a new array of fares, one per ride, by calling `fareOf`.

The program around them reads the input and prints the array your function returns, on one line with single spaces. Every ride is at least 1 metre long, so every fare is at least 30.
