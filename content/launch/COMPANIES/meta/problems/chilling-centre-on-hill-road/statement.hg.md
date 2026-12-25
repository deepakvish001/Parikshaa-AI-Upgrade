Ek dairy pahadi road par ek chilling centre plan kar rahi hai. Road ka point neeche se uski km me doori hai. Farms ek ek karke scheme me aate hain. Farm `i` point `x` par hai aur roz `w` cans bhejta hai.

Centre kisi bhi point `p` par ho sakta hai. Har din har can apne farm se centre jaata hai:

- centre se **neeche** wala farm (`x < p`) chadhta hai, aur har can par har km ke `a` rupaye deta hai;
- centre se **upar** wala farm (`x > p`) utarta hai, aur har can par har km ke `b` rupaye deta hai.

**Har farm ke judne ke baad, ab tak ke saare farms ke liye best point aur wahan ka roz ka kharcha nikaalo.** Best point par total kharcha sabse kam hota hai. Agar kai points par wahi kharcha ho to sabse neeche wala lo. Centre abhi sirf plan hai, isliye har report naya point chun sakti hai.

Har farm ke baad best point print karo. Phir ek baar in saari reports ke **roz ke kharchon ka sum** print karo (har judne wale farm ka ek kharcha).

Function `centreReport(a, b, farms)` likho (Python aur C me: `centre_report`) jo har farm ka best point aur wo sum de. Sum signed 64-bit integer me aa jaata hai, par 2^53 se bada ho sakta hai, to JavaScript me use `BigInt` me rakho.
