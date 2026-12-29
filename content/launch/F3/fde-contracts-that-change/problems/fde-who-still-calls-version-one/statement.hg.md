Call log se pata karo ki purana API version abhi kaun call karta hai, aur kaunse purane version band ho sakte hain.

Ek railway apni status feed ke purane version band karna chahti hai. Pichhle saal usne teen hafte ki shaanti ke baad ek band kiya, aur mahine mein ek baar chalne wala billing job toot gaya.

**`closing(log, sunsets, today)` likho.** Saare din `"2027-03-31"` jaise text hain.

- `log` dicts ki list hai jinme `day`, `caller`, `version` aur `calls` hain, kisi order mein nahi. Ek caller ka ek din kai lines par ho sakta hai. Koi line `today` ke baad ki nahi hai.
- `sunsets` ek dict hai, har purane version se uski sunset date. Version us din **tak, us din samet** use ho sakta hai. Jo version isme nahi hain unhe chhod do.

**Abhi kaun call karta hai?** Caller aur purane version ki har jodi ko alag se dekho, un alag alag dinon se jab usne call kiya:

1. **Usual gap** do paas wale call dinon ke beech sabse zyada dinon ki ginti hai; sirf ek call din ho to ye 30 hai.
2. **Silence** aakhri call din se `today` tak ke dinon ki ginti hai.
3. Jodi **ruk chuki hai** agar uski silence 7 din se zyada **aur** usual gap ke dugne se bhi zyada hai. Warna wo abhi call karti hai.

**Ek dict return karo:**

- `phone`: abhi call karne wali har jodi ka ek dict, jisme `caller`, `version`, `days_left` (`today` se sunset date tak, uske baad negative) aur `calls` (pichhle 30 dinon ki calls ka jod, aaj bhi unme se ek din hai) hain. Sort: sabse kam `days_left`, phir sabse zyada `calls`, phir `caller`, phir `version`.
- `close`: wo purane version jinki sunset date nikal chuki hai **aur** jinhe koi abhi call nahi karta, alphabetical order mein.

Alphabetical, `caller` aur `version` ke liye bhi, matlab jaise Python texts compare karta hai: `"v10"` `"v2"` se pehle aata hai.
