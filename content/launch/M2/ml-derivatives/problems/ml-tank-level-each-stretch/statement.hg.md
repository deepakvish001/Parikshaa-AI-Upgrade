Rafiq din mein kuch baar hostel ki paani ki tanki dekhta hai. Har baar wo ghadi ka time aur paani ka level likhta hai. Wo barabar gap par nahi dekhta: kabhi 2 minute baad aata hai, kabhi 50 minute baad.

Do paas paas ki readings ke beech **slope** batata hai ki har beete minute mein level kitna badla:

$$\text{slope} = \frac{\text{change in level}}{\text{change in time}}$$

Agar level 2 minute mein 10 se 14 ho jaaye, to slope $4 / 2 = 2$ hai: level har minute 2 unit badha. Girte level ka slope 0 se neeche hota hai, aur jo level waisa hi rahe uska slope 0 hai.

**`stretch_slopes(times, levels)` likho.** Dono ek hi length `n` ke 1-D float arrays hain, aur `times` hamesha badhta hai. `n - 1` slopes kram se return karo: pehle reading 1 se reading 2 tak ka, phir reading 2 se reading 3 tak ka, aur aise hi aage. List ya array, dono chalenge. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
