Jaipur ka ek chhota bank har transfer ko score deta hai: score jitna bada, transfer utna hi fraud jaisa dikhta hai. Phir log transfers ko haath se check karte hain, par wo **har din** zyada se zyada `budget` transfer hi check kar sakte hain.

Har din team **usi din** ke sabse bade score wale `budget` transfer check karti hai. Scores barabar hon to chhote index wala transfer pehle check hota hai. Agar kisi din `budget` se kam transfer hain, to sab check hote hain; bache hue checks bekaar jaate hain, wo doosre din nahi jaate.

Jo check kiya gaya transfer fraud nikla, wo **caught** hai. Saare dinon ko mila kar ye nikaalo

$$\text{precision} = \frac{\text{caught}}{\text{checked}} \qquad \text{recall} = \frac{\text{caught}}{\text{all frauds}} \qquad \text{saved} = \frac{\text{rupees of caught frauds}}{\text{rupees of all frauds}}$$

Agar ek bhi fraud nahi hai, to recall aur saved dono `0` hain.

**`checked_by_team(day, score, fraud, amount, budget)` likho.** Pehle chaar 1-D arrays hain jinme har transfer ki ek entry hai, kisi khaas kram mein nahi: din mile hue hain, aur din ke numbers mein gaps ho sakte hain. `fraud` mein 0 aur 1 hain. Precision, recall aur saved return karo. Inputs ko mat badalna. Ek case mein 30,000 transfer ho sakte hain.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
