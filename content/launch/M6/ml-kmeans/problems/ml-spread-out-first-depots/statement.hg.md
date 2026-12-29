k-means++ se `k` pehle centres chuno, jisme door wale stalls ka chance zyada hai, diye random numbers se.

`u` mein 0 se 9999 tak ke `k` poore numbers hain; $u_j$ matlab fraction $u_j / 10000$.

1. Pehla depot index $\lfloor u_0 \cdot n / 10000 \rfloor$ wala stall hai.
2. Har agle depot $j$ ke liye stall $i$ ka weight $w_i$ ab tak chune **sabse paas** depot se squared distance hai:

$$w_i = \min_{c \in \text{chosen}} \|x_i - x_c\|^2$$

3. $W$ weights ka jod aur $C_i = w_0 + w_1 + \dots + w_i$ ho to agla depot **sabse chhota** $i$ hai jiske liye

$$C_i > \frac{u_j}{10000} \cdot W$$

4. $W = 0$ ho to ab tak na chuna sabse chhota index lo.

**`first_depots(stalls, k, u)` likho.** `stalls` `(n, d)` shape ka integer array hai, `u` `k` lambai ka integer array. **`k` chune indices** kram mein, **aur** saare `k` depots lagne ke baad weights $w_i$ ka **jod return karo**. Sab kuch poore numbers hain, isliye bina rounding compare karo: dono taraf 10000 se guna karo.
