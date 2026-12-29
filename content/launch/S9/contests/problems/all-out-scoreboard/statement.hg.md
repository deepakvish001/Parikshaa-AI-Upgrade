Home aur Away ke kabaddi match ka **final score batao**. Har team court par `7` players se shuru karti hai. Events ek string me aate hain, left se right:

- `W`: Home ek Away player ko out karta hai.
- `L`: Away ek Home player ko out karta hai.

Har event par:

- Score karne wali team ko `1` point, aur out hua player court chhodta hai.
- Phir score karne wali team ka **ek** out player wapas aata hai, agar koi out hai.
- Kisi team ka **koi player na bache** to wo **all out** hai: doosri team ko turant `2` extra points, aur khaali team ke saare `7` wapas.

`finalScore(events)` likho (Python aur C me: `final_score`) jo **Home aur Away ke points lautaye**.
