Often the question also asks **where**: which days? Keep 3 more integers:

- `start`: where the current run began. Set `start = i` when you start fresh.
- `bestL` and `bestR`: the block behind `best`. When `cur > best`, copy `bestL = start` and `bestR = i`.

**Ties.** Many blocks can share the best sum. Pick a rule, and make the code match it:

- `cur > best` (strict) keeps the first block found, which is the one that **ends first**. With `>=` you keep the last one.
- Start fresh on `cur < 0`, and extend on `cur == 0`. A run with sum 0 then stays attached, so the block **starts as early as possible**. Starting fresh on `cur <= 0` gives the latest start instead.

Neither rule is right by itself. The problem statement decides. Read it, then test a tie such as `2 -2 5`, where both `2 -2 5` and `5` alone give 5.

**Worked example 2** follows Arjun, who delivers food on a scooter. Each day's number is his earnings minus fuel. His best run is days 2 to 8, with a total of 1050 rupees.

That run keeps a loss of 600 rupees inside it. Why? Before that day, the run had 750 rupees, so after the loss it still had 150. The run never went negative, so Kadane kept it.
