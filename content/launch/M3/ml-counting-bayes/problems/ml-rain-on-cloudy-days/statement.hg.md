Ek kisaan monsoon mein har din apni diary mein do nishaan likhta hai: subah baadal the (1) ya nahi (0), aur us din baarish hui (1) ya nahi (0).

Wo do sawaal poochhta hai jo sunne mein ek jaise lagte hain:

1. **Baadal wale** dinon mein se kitne hisse mein baarish hui?
2. **Baarish wale** dinon mein se kitne hisse mein baadal the?

Jo chance sirf un dinon ko dekhta hai jahan koi baat sach pata ho, use **conditional** chance kehte hain. Ise $P(\text{rain} \mid \text{cloud})$ likhte hain aur "baadal diye hue hain, to baarish ka chance" padhte hain. Diary se ye hai

$$P(\text{rain} \mid \text{cloud}) = \frac{\text{days with cloud and rain}}{\text{days with cloud}}$$

aur $P(\text{cloud} \mid \text{rain})$ wahi hai, bas dono words ki jagah badal do.

**`rain_and_cloud(cloud, rain)` likho.** Dono arguments 0 aur 1 ke 1-D NumPy arrays hain, barabar length ke; dono mein jagah `i` ek hi din hai. Do numbers return karo: pehle $P(\text{rain} \mid \text{cloud})$, phir $P(\text{cloud} \mid \text{rain})$.

Agar diary mein koi baadal wala din nahi hai, to pehla number nahi nikal sakta: uske liye `-1.0` return karo. Agar koi baarish wala din nahi hai, to doosre ke liye `-1.0` return karo.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
