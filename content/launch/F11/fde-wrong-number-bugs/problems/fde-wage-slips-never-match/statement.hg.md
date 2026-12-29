Ek chain ke bakers ko minute ke hisaab se paisa milta hai, aur jo raat mein kaam kare use kuch extra milta hai. Mahine ke ant mein har ek ko poore rupayon mein slip milti hai.

**Customer ne kya dekha.** "Ramesh notebook rakhta hai. Paanch shifts ke wo Rs 2,232 ginta hai, aur uski slip Rs 2,230 kehti hai. Salma ki slip Rs 3 zyada hai. Fark kabhi bada nahi hota, aur slip lagbhag kabhi sahi nahi hoti. Sirf jinki shifts poore ghanton ki hain unhe koi shikayat nahi."

**`month_slip(worker)` ko** aise kaam **karna chahiye**. `worker` ek dict hai jisme `rate` (ek ghante ke paise), `extra` (percent), `fund` (percent), `advance` (pehle hi diye gaye rupaye) aur `shifts` hain. Har shift mein `minutes` hai, aur `night`: inme se kitne minute raat ke the.

- Ek minute ki keemat `rate` ka saathwa hissa hai. Raat ka minute `extra` percent zyada ka hota hai.
- Mahine ki kamai saare minutes ka exact jod hai. **Use apne aap kabhi round nahi kiya jaata.**
- `pay` mahine ki kamai hai, poore rupayon mein, aadha upar jaata hai.
- `fund` mahine ki **exact** kamai ka `fund` percent hai, poore rupayon mein, aadha upar jaata hai.
- `in_hand` hai `pay - fund - advance`. Advance bahut bada ho to ye zero se neeche ho sakta hai.

Ek dict return karo jisme `pay`, `fund`, `advance` aur `in_hand` ho. `half_up(x, d)` poore numbers ko divide karke round karta hai, aur sahi hai.

Program chalta hai. **Galti dhoondo aur `month_slip` ko theek karo.**
