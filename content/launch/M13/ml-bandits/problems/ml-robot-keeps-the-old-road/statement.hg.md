Ek chhota robot colony mein parcel pahunchata hai. Har trip mein wo `k` roads mein se ek leta hai, aur trip se points milte hain: tez trip par zyada, dheemi par kam. Har road ke liye wo ek **estimate** rakhta hai, aur saare 0 se shuru hote hain.

Trip `t` par use is plan par chalna chahiye:

- Agar `coins[t] < eps` hai, to wo road `spare[t]` aazmata hai. Warna sabse bade estimate wali road leta hai. Sabse bade se `1e-9` ke andar wale estimates barabar maane jaate hain, aur sabse chhota road number jeetta hai. Bana hua function `first_best` yahi karta hai.
- **Har** trip ke baad us road ka estimate abhi mile points `x` ki taraf khisakta hai:

$$Q \leftarrow Q + s \cdot (x - Q)$$

- Sabse nayi trip ka hissa `s` tab tak $1/N$ hai jab tak wo kam se kam `alpha` ho, jahan $N$ is road ki trips ginta hai, ye wali milakar. Uske baad `s` hamesha `alpha` rehta hai.

**Logon ne kya dekha.** Pehle kuch hafte robot ne achhi roads chuni. Phir uski pasandeeda road par khudai shuru hui. Wahan ki trips dheemi ho gayi, doosri road saaf behtar thi, aur robot us road ko aazma bhi chuka tha. Phir bhi wo baar baar khudi hui road par hi lautta raha.

**Bug dhoondo aur `drive(points, coins, spare, eps, alpha)` ko theek karo.** `points` mein har trip ki ek row aur har road ka ek column hai; sirf li hui road ke points dikhte hain. Li gayi roads ki list aur kamaye hue points ka sum return karo. Inputs ko mat badalna. Starter mein kharab program hai: wo chalta hai, par plan par nahi chalta.
