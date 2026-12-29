Naapo ki fraud team kya pakadti hai jab wo **har din** zyada se zyada `budget` transfers check kar sakti hai, sabse bade score pehle.

- Har din team **us din** ke sabse bade score wale `budget` transfers check karti hai. Score barabar ho to chhota index pehle.
- Kisi din `budget` se kam transfers hon to sab check hote hain; bache checks kho jaate hain, agle din nahi jaate.
- Check kiya hua fraud transfer **caught** hai.

Saare din milakar:

$$\text{precision} = \frac{\text{caught}}{\text{checked}} \qquad \text{recall} = \frac{\text{caught}}{\text{all frauds}} \qquad \text{saved} = \frac{\text{rupees of caught frauds}}{\text{rupees of all frauds}}$$

Koi fraud hi na ho to recall aur saved dono `0` hain.

**`checked_by_team(day, score, fraud, amount, budget)` likho.** Pehle chaar 1-D arrays hain, har transfer ki ek entry, kisi khaas kram mein nahi: din mile hue hain aur din ke numbers mein gap ho sakta hai. `fraud` mein 0 aur 1 hain. **precision, recall aur saved return karo.** Inputs mat badalna. Ek case mein 30,000 transfers ho sakte hain.
