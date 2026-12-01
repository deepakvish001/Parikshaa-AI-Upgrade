**Kadam 4** hai jaanchna, phir seekhna. Samples pass hone se program sahi nahi ho jaata.

1. **Samples chalao.** Agar koi fail ho, to code chhoone se pehle statement phir padho.
2. **Kadam 2 ke edge cases chalao:** n = 1, sab barabar, negatives, sabse badi values.
3. **Stress test:** bahut saare chhote random inputs par tez version ko brute force se milao.
4. **Limits aazmao.** Sabse bada input ek baar chalao aur time dekho.
5. **Jo seekha wo likho:** observation, aur jo bug aapne kiya.

Stress test ke 3 hisse hain: ek **generator** jo chhota random input banata hai, us par chalte **brute** aur **tez** version, aur ek **compare loop** jo 1st mismatch par rukta hai aur input chhapta hai.

Neeche wala program even-sum pairs ka stress test karta hai. Iska generator fixed-seed formula hai, to har run me C++ aur Java wahi inputs banate hain. Chhota n brute ko turant rakhta hai, aur -5 se 5 tak ki values me negatives aur 0 jaan-boojh kar hain. Ye tez version sahi hai, to saare 1000 tests milte hain.

> **Note:** Abhyaas ke baad brute aur generator likhne me 2 ya 3 minute lagte hain. Jab mismatch chhapta hai, to input chhota hota hai, to aap use haath se trace kar sakte ho.
