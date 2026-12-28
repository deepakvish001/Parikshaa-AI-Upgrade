A district has `n` weather stations. Each station has a place, given by `d` whole numbers (such as kilometres east, kilometres north and height), and today's `p` readings (rain, temperature, wind and so on). There are `m` villages without a station.

The estimate for a village is the **mean of the readings of its `k` nearest stations**. With $N(v)$ the set of these $k$ stations and $y_{ic}$ reading $c$ of station $i$:

$$\hat y_{vc} = \frac{1}{k} \sum_{i \in N(v)} y_{ic}$$

Nearness is the Euclidean distance between the places. If two stations are equally far from a village, the one with the **smaller index** counts as nearer.

**Write `village_weather(S, Y, V, k)`.** `S` is an integer array of shape `(n, d)` with the places of the stations, `Y` a float array of shape `(n, p)` with their readings, and `V` an integer array of shape `(m, d)` with the places of the villages. Return an array of shape `(m, p)`: one row for each village, one column for each reading. Do not change the inputs.

There can be a million pairs of a village and a station, so let NumPy work on all villages together.
