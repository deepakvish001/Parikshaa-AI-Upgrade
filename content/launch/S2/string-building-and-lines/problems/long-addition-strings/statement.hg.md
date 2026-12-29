Class 8 ke booth par tumhe text me bahut bade numbers ke `t` pairs milte hain. **Har pair ka sum print karo.** Kuch me ek lakh digits hain, kisi bhi integer type se bahut zyada, to school ki tarah jodo: **digit by digit, right se, carry ke saath**.

Number **zeros** se shuru ho sakta hai, jaise `0099`. Sum **bina leading zeros** ke print karo: `0099 + 1` `100` hai. Sum zero ho to sirf ek `0` print karo.

Function `addStrings(a, b)` likho. Ise dono numbers digits ki strings ki tarah milte hain aur ye unka jod string ki tarah lautata hai. Iske aas-paas ka program numbers padhta hai aur tumhara function jo lautaye wo print karta hai.

Jawab banane ka achha tareeka: har naya digit string ke **end** me jodo, taaki string me jod ulta rahe, aur end me use **ek baar reverse** karo. Har digit aage jodna har baar poori string copy karta hai, aur 10^5 digits ke liye ye bahut dheema hai.

Strings ko `long long` ya `long` me mat badlo: 64-bit integer me sirf lagbhag 19 digits aate hain.
