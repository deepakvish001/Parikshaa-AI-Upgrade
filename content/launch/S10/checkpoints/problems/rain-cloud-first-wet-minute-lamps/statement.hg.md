Har lamp ke liye wo pehla poora minute batao jab chalta cloud use dhak le.

- Cloud `n` corners wala **convex polygon** hai, counter-clockwise. Lagataar teen corners ek line par ho sakte hain.
- Har minute uska har point `(vx, vy)` khisakta hai, bina ghume ya kheenche.
- `q` lamps hain. Lamp **minute t par geela** agar `t` minute chalne ke baad wo cloud ke andar ya edge par ho.
- Sirf **poore** minutes `t = 0, 1, 2, ...` gine jaate hain.

**Har lamp ka pehla geela poora minute batao, na ho to `-1`.**

Function `firstWet(cloud, vx, vy, lamps)` likho (Python aur C me: `first_wet`) jo `q` jawab kram me lautaye.
