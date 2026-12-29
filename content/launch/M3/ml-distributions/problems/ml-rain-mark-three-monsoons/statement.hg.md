Har chance `q` ke liye wo value dhundo jahan mixture ka CDF `q` ke barabar ho.

Monsoon ke kind $j$ ki baarish (cm) `means[j]` aur `sds[j]` wala normal hai, aur weight $w_j$ (poora number). Zyada se zyada $x$ cm ka chance:

$$F(x) = \sum_j \frac{w_j}{W} \cdot \Phi\left(\frac{x - \text{means}_j}{\text{sds}_j}\right), \quad W = \sum_j w_j$$

$\Phi$ standard normal CDF. $q$ ka **rain mark** wo $x$ hai jiske liye $F(x) = q$, 0 aur 1 ke beech har $q$ ke liye theek ek.

**`rain_marks(weights, means, sds, chances)` likho.** Pehle teen same lambai ke 1-D arrays, `weights` poore numbers. `chances` $q$ values ka 1-D float array, kisi order me, repeats bhi.

**Rain marks ka array usi order me return karo.** 0 se neeche mark jaisa hai waisa lautao. Inputs ko mat badalna.

Starter ka `bell_cdf(z)` kisi bhi shape ke array ka $\Phi$ deta hai; das lakh numbers lagbhag 0.1 second, par har call ki bhi thodi cost. 40000 chances ho sakte hain, to sab par ek saath kaam karo.
