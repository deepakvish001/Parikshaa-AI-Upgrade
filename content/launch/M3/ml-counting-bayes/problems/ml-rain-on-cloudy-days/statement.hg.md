Roz ke baadal aur baarish ke marks se 2 conditional probabilities nikaalo.

$$P(\text{rain} \mid \text{cloud}) = \frac{\text{days with cloud and rain}}{\text{days with cloud}}$$

$P(\text{cloud} \mid \text{rain})$ wahi hai, dono words ki jagah badal kar. $P(A \mid B)$ matlab "jin dino me B sach hai unme A ka chance" (**conditional** chance).

**`rain_and_cloud(cloud, rain)` likho.** Dono 0 aur 1 ke same lambai ke 1-D NumPy arrays hain; jagah `i` dono me wahi din hai.

**Do numbers return karo: $P(\text{rain} \mid \text{cloud})$, phir $P(\text{cloud} \mid \text{rain})$.**

Koi cloudy din na ho to pehla `-1.0`; koi baarish wala din na ho to doosra `-1.0`. Aas paas ka program cases padhta hai aur results print karta hai.
