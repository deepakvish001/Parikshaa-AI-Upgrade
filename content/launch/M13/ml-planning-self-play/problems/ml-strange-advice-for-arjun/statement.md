Arjun (player `0`) and Divya (player `1`) play Kabza, a small board game. Whoever captures a token moves **again**, so the turns do not always alternate. Their program thinks by playing the game many times inside a tree and counting.

Place `0` of the tree is the present position; place `i` hangs under the earlier place `parent[i]`. `who[i]` is the player who moves at place `i`. `result[i]` is how a quick playout from place `i` ends: `1` when Arjun wins, `0` for a draw, `-1` when Divya wins. A place with nothing below it is a finished game, and `result[i]` is its true end.

One play of the program goes like this:

1. **Walk.** Start at place `0`. While every place directly below the present one has been visited, go on to the one with the best value

$$U(j) = \text{mean}(j) + c \cdot \sqrt{\frac{\ln N(i)}{N(j)}}$$

Here $i$ is the present place, $j$ a place directly below it, $N$ counts the earlier plays that came through a place, and $\text{mean}(j)$ is the average result of those plays through $j$. The second part, with $c$, is the program's curiosity: it is large for places seen rarely. Values within `1e-9` are equal; the smallest number wins.

2. **Open.** If some places below the present one are not visited yet, go to the one with the smallest number and stop there. If nothing is below, stop too.
3. **Play out.** Read `result` at the place where the walk stopped.
4. **Go back.** Every place on the walk, place `0` included, counts one more play and adds the result.

After `plays` plays the program recommends the place below `0` with the most visits; the smallest number wins a tie.

**The program in the starter is broken.** In one test a move wins at once if Divya blunders and loses if she answers well. The program recommends it, and the more plays it gets, the surer it is. When Divya is the one to move at place `0`, its advice is even worse: it likes the moves that lose for her. Each player should be taken to choose what is good for **himself or herself**.

**Repair `think(parent, who, result, plays, c)`.** Return three things: the visits of the places directly below `0` in the order of their numbers, the recommended place, and the average result of all plays as seen by the player who moves at place `0` (a win for that player is `1`).
