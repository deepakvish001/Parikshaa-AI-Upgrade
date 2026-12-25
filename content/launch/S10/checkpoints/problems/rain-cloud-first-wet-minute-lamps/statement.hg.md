Weather radar par airfield ke paas ek rain cloud dikh raha hai. Upar se dekho to wo `n` corners wala **convex polygon** hai, corners counter-clockwise diye gaye hain. Hawa use bina ghumaye aur bina kheenche dhakelti hai: har minute cloud ka har point `(vx, vy)` khisakta hai.

Zameen par `q` lamps hain. Lamp **minute t par geela** hai agar cloud apni abhi wali jagah se `t` minute chalne ke baad lamp cloud ke andar ya uske edge par ho. Radar sirf **poore** minutes `t = 0, 1, 2, ...` par photo leta hai, isliye jis lamp ko cloud do photos ke beech poora paar kar jaaye, wo tab geela nahi dikhta.

**Har lamp ke liye wo pehla poora minute batao jab wo geela ho, ya `-1` agar aisa koi minute nahi.**

Function `firstWet(cloud, vx, vy, lamps)` likho (Python aur C me: `first_wet`) jo `q` jawab kram me lautaye.
