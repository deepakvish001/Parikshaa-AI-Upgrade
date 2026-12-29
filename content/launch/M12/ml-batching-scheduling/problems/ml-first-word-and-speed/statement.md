Compute serving metrics from a token log: time to first token and mean gap per request, and the server's throughput.

The log says **which request** got each token and **when** (in milliseconds). Several workers write into it, so its lines are **not in order of time**.

- **first wait** of a request: time of its earliest token minus its arrival;
- **mean gap** of a request: the mean time between one of its tokens and its next one, in order of time;
- **speed** of the whole server, in tokens a **second**:

$$\text{speed} = 1000 \cdot \frac{\text{tokens in the log}}{\text{latest token time} - \text{earliest arrival}}$$

**Write `read_log(arrival, who, when)`.** `arrival` holds the arrival time of requests 0, 1, …, n−1, in any order of time. `who[j]` and `when[j]` are the request number and the time of the log's line j. **Return `(wait, gap, speed)`:** two arrays of length n and one number.

A request with exactly one token has gap `0`. A request with no token yet has wait `-1` and gap `0`; its arrival still counts for the earliest arrival. Two tokens of one request may have the same time.

The program around your function reads the cases and prints the results.
