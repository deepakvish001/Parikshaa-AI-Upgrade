Estimate the readings at each village as the **mean of the readings of its `k` nearest stations**.

With $N(v)$ the set of these $k$ stations and $y_{ic}$ reading $c$ of station $i$:

$$\hat y_{vc} = \frac{1}{k} \sum_{i \in N(v)} y_{ic}$$

Nearness is the Euclidean distance between places. If two stations are equally far, the **smaller index** counts as nearer.

**Write `village_weather(S, Y, V, k)`.** `S` is an integer array of shape `(n, d)` with the places of the stations, `Y` a float array of shape `(n, p)` with their readings (rain, temperature and so on), and `V` an integer array of shape `(m, d)` with the places of the villages. **Return an array of shape `(m, p)`**: a row per village, a column per reading. Do not change the inputs.

There can be a million pairs of a village and a station, so let NumPy work on all villages together.
