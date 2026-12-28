4 bits mein store kiya weight -8 se 7 tak ka whole number hota hai. Computer aadhe byte ka pata nahi rakh sakta, isliye hum **ek byte mein do weights** rakhte hain.

Weight $q$ ke 4 bits wahi hain jo $q$ ke hain agar wo 0 ya zyada hai, aur $q + 16$ ke hain agar wo negative hai. Yaani 5 hai `0101`, aur -3 hai 13, jo `1101` hai.

Weights kram se jodon mein jaate hain. Jode ka **pehla** weight byte ka **low** half leta hai (1, 2, 4 aur 8 wale bits), **doosra** weight **high** half leta hai (16, 32, 64 aur 128 wale). Agar weights ki ginti odd hai, to aakhri byte ke high half mein 0 hota hai.

**Teen functions likho.**

- `pack4(q)`: `q` `n` weights ka 1-D `int8` array hai. Bytes ko $\lceil n / 2 \rceil$ lambai ke `uint8` array mein return karo.
- `unpack4(data, n)`: `data` aisa hi `uint8` array hai. `n` weights unke sign ke saath return karo, padding ke bina.
- `dot4(data, v, scale)`: `v` `n` inputs ka 1-D `int8` array hai. Ye number return karo, jahan $q_i$ wo weights hain jo `data` ke andar hain:

$$\mathrm{scale} \cdot \sum_{i=1}^{n} q_i \cdot v_i$$

Sum bilkul exact hona chahiye: wo `int8` ki had se bahut bada ho sakta hai. Inputs ko mat badalna.
