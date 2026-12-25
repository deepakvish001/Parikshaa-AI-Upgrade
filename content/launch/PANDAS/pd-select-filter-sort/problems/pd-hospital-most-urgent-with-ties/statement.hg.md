Hospital desk ke paas table `patients` hai jisme columns `name` aur `urgency` hain. Rows usi order mein hain jis order mein patients aaye.

Doctor ke paas `k` patients ka time hai. **Lekin jo patient aakhri bulaye gaye jitna hi urgent hai, wo chhootna nahi chahiye.**

**`most_urgent(patients, k)` likho.** Sabse zyada `urgency` wale `k` patients ki rows return karo, aur unke saath har wo patient bhi jiski `urgency` un `k` mein sabse kam wali ke barabar hai. Order: zyada `urgency` pehle; barabar urgency mein aane ka order. Agar patients `k` ya usse kam hain, to sabko isi order mein return karo.
