Ek road par farms ek ek karke judte hain; farm `i` point `x` (neeche se km) par hai aur roz `w` cans bhejta hai. **Har farm judne ke baad chilling centre ke liye best point `p` aur wahan ka roz ka kharcha nikaalo.**

- Centre se **neeche** wala farm (`x < p`) har can par har km ke `a` rupaye deta hai.
- Centre se **upar** wala farm (`x > p`) har can par har km ke `b` rupaye deta hai.
- Best point par ab tak ke saare farms ka total kharcha sabse kam hota hai. Kai points par wahi kharcha ho to sabse neeche wala lo.
- Har report naya point chun sakti hai.

Har farm ke baad best point print karo. Phir ek baar in saari reports ke **roz ke kharchon ka sum** print karo (har jude farm ka ek kharcha).

Function `centreReport(a, b, farms)` likho (Python aur C me: `centre_report`) jo har farm ka best point aur wo sum de. Sum signed 64-bit integer me aa jaata hai, par 2^53 se bada ho sakta hai, to JavaScript me use `BigInt` me rakho.
