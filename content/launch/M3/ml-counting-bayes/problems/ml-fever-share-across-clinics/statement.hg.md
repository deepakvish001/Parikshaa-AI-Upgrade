Ek district mein `n` clinics hain. Pichhle hafte clinic $i$ mein $w_i$ patients aaye, aur uske patients mein se $r_i$ hisse ko bukhaar tha. Numbers $w_i$ seedhi ginti hain: unka sum 1 **nahi** hai.

Hafte ke har patient ka ek card ek hi box mein hai, aur har card nikalne ka chance barabar hai. Do cheezein chahiye:

1. **Overall rate**: iska chance ki nikla hua card bukhaar wale patient ka hai;
2. har clinic ke liye **bukhaar mein uska hissa**: iska chance ki card clinic $i$ ka hai, jab pata ho ki card bukhaar wale patient ka hai.

**`fever_shares(patients, rates)` likho.** `patients` ginti $w_i$ ka 1-D integer array hai aur `rates` rate $r_i$ ka 1-D float array, 0 se 1 tak. Overall rate aur `n` hisson ka 1-D float array return karo, clinics ke order mein.

Kisi clinic mein 0 patients ho sakte hain; tab uska hissa 0 hai. Kam se kam ek clinic mein patient zaroor hai. Agar **kisi bhi** patient ko bukhaar nahi hai, to overall rate 0 hai, aur hamare rule se har hissa `0.0` hai. Inputs ko mat badalna.

Product $w_i r_i$ ka whole number hona zaroori nahi, kyunki rates round kiye hue hain. Use jaisa hai waisa hi lo.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
