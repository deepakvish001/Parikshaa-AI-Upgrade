Every hosteller has a mess card code. The notice board may show only its **last `k` characters**. Students type the code with spaces and `-` marks wherever they like.

**Write the function `maskCard(typed, k)`.** Do these steps:

1. Remove every space and every `-` from `typed`.
2. Keep the last `k` characters as they are and write `*` for each character before them.
3. Cut the result into groups of four **from the left** and join the groups with `-`. The last group may be shorter.

If `k` is `0`, every character is hidden. If `k` is the length of the code or more, nothing is hidden. The program around your function calls it once for every card.
