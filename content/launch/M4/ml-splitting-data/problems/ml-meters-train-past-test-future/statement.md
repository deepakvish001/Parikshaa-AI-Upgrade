Test on time-ordered data in rounds: older days train, later days are tested. Rows are **not in time order** and several may share a day. Row `i` was read on day `day[i]` and shows `use[i]` units.

Round $r = 0, 1, 2, \ldots$ starts at day

$$s_r = \text{first} + r \cdot \text{horizon}$$

and there is a round for every $s_r$ not after the last day found in `day`. In round $r$:

- **Test rows** have $s_r \le \text{day} < s_r + \text{horizon}$.
- The `gap` days just before $s_r$ are used by nobody. Let $e_r = s_r - \text{gap}$.
- **Train rows** have $\text{day} < e_r$. If `window` is more than 0, they must also have $\text{day} \ge e_r - \text{window}$. If `window` is 0, all older days count.

The **drift** of a round is the average use of its test rows minus the average use of its train rows. A round with no test rows or no train rows has drift `0`.

**Write `future_rounds(day, use, first, window, gap, horizon)`.** `day` and `use` are 1-D integer arrays. **Return three 1-D arrays** with one value per round, rounds in order: the number of train rows, the number of test rows and the drift. Do not change the inputs. One case can have 40,000 rows and 20,000 rounds.
