Tum gaon ke ek kabaddi match ka scoreboard sambhaalte ho, Home aur Away ke beech. Har team court par `7` players ke saath shuru karti hai.

Match events ki ek string hai, jo left se right padhi jaati hai:

- `W`: Home ek Away player ko out karta hai.
- `L`: Away ek Home player ko out karta hai.

Out karne wali team ko `1` point milta hai. Out hua player court chhod deta hai. Saath hi, score karne wali team ka **ek** out player wapas aata hai, agar uska koi out hai.

Jab kisi team ka court par **koi player nahi bachta**, wo **all out** hai: doosri team ko turant `2` extra points milte hain, aur khaali team ke saare `7` players wapas aa jaate hain.

**Final score batao.**

Function `finalScore(events)` likho (Python aur C me: `final_score`) jo Home aur Away ke points lautaye.
