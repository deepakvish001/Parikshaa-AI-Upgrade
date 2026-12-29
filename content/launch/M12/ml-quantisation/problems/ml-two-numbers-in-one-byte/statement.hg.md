4-bit weights (-8 se 7 tak ke whole numbers) ko **ek byte me do** pack karo, unpack karo, aur dot product lo.

Weight $q$ ke 4 bits: $q$ 0 ya zyada ho to $q$ ke, negative ho to $q + 16$ ke. To 5 `0101` hai, aur -3 hota hai 13, yaani `1101`. Weights order me jodiyon me jaate hain. Jodi ka **pehla** byte ka **low** half leta hai (1, 2, 4, 8 wale bits), **doosra** **high** half (16, 32, 64 aur 128 wale). Weights odd hon to aakhri byte ke high half me 0 hai.

**Teen functions likho.**

- `pack4(q)`: `q` `n` weights ka 1-D `int8` array hai. Bytes $\lceil n / 2 \rceil$ length ke `uint8` array me return karo.
- `unpack4(data, n)`: `data` aisa `uint8` array hai. `n` weights unke signs ke saath return karo, padding ke bina.
- `dot4(data, v, scale)`: `v` `n` inputs ka 1-D `int8` array hai. Ye number return karo, jahan $q_i$ `data` ke andar ke weights hain:

$$\mathrm{scale} \cdot \sum_{i=1}^{n} q_i \cdot v_i$$

Sum exact hona chahiye: wo `int8` se kahin bada ho sakta hai. Inputs ko mat badalna.
