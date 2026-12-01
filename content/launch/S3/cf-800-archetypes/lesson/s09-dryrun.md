A guess that breaks. Coins are worth 1, 3 and 4. What is the fewest number of coins that add up to n? A guess: take as many 4s as fit, then 3s, then 1s. It matches every case from n = 1 to 5.

The program tries every mix for n = 1 to 8 (the brute force) and prints it next to the greedy guess, 1 row per frame. For n = 1 to 5 they agree. At n = 6 the greedy takes 4 + 1 + 1, which is 3 coins, but 3 + 3 needs only 2. n = 7 and n = 8 agree again. Checked further, the greedy also fails at 10, 14, 18 and every n of the form 4k + 2 from 6 on.

A pattern that fits 5 cases is a guess, not a proof.
