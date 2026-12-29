Ek freight railway apni status feed ke purane version band karna chahti hai. Har purane version ki ek sunset date hai, aur saare customers ko chitthi mil chuki hai. Pichhle saal railway ne ek version uski date par band kar diya, kyunki "teen hafte se kisi ne call nahi kiya tha". Mahine ki pehli tareekh ko ek cement company ke billing job ko, jo mahine mein ek baar chalta hai, darwaza band mila. Is baar railway call log dekhna chahti hai.

**`closing(log, sunsets, today)` likho.**

- `log` dicts ki list hai jinme `day`, `caller`, `version` aur `calls` hain. Lines kisi order mein nahi hain, aur ek caller ka ek hi din kai lines par ho sakta hai, har server se ek.
- `sunsets` ek dict hai, har purane version se uski sunset date. Version us din **tak, us din samet** use ho sakta hai. Jo version isme nahi hain wo purane nahi hain: unhe chhod do.
- Saare din `"2027-03-31"` jaise text hain. Koi line `today` ke baad ki nahi hai.

**Abhi kaun call karta hai?** Caller aur purane version ki har jodi ko alag se dekho, un alag alag dinon se jab usne call kiya:

- **usual gap** do paas wale call dinon ke beech sabse zyada dinon ki ginti hai; sirf ek call din ho to ye 30 hai;
- **silence** aakhri call din se `today` tak ke dinon ki ginti hai;
- jodi **ruk chuki hai** agar uski silence 7 din se zyada **aur** usual gap ke dugne se bhi zyada hai. Warna wo abhi call karti hai.

Ek dict return karo:

- `phone`: abhi call karne wali har jodi ka ek dict, jisme `caller`, `version`, `days_left` (`today` se sunset date tak, uske baad negative) aur `calls` (pichhle 30 dinon ki calls ka jod, aaj bhi unme se ek din hai) hain. Ise sort karo: sabse kam `days_left` pehle, phir sabse zyada `calls`, phir `caller`, phir `version`, dono alphabetical order mein.
- `close`: jo version aaj band ho sakte hain, alphabetical order mein: sunset date nikal chuki hai **aur** koi abhi call nahi karta.

Alphabetical ka matlab jaise Python texts compare karta hai: `"v10"` `"v2"` se pehle aata hai.
