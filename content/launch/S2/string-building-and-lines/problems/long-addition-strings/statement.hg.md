Pune Science Mela me Class 8 ek booth chalati hai jiska naam hai **The Big Number Counter**. Visitor lambi kaagaz ki pattiyon par do bahut bade numbers likhta hai, aur booth ka program unhe jodta hai. Kuch numbers me ek laakh digits hote hain, kisi bhi integer type ke liye bahut zyada, isliye program ko waise jodna hoga jaise humne school me seekha: **digit-dar-digit, right se, carry ke saath**.

Visitors laparwah hain. Kabhi-kabhi wo number **zeros** se shuru karte hain, jaise `0099`. Jod **bina leading zeros ke** print hona chahiye: `0099 + 1` hai `100`. Agar jod zero ho, to ek akela `0` print karo.

Tumhe numbers ki `t` jodiyan milti hain. **Har jodi ke liye jod print karo.**

Function `addStrings(a, b)` likho. Ise dono numbers digits ki strings ki tarah milte hain aur ye unka jod string ki tarah lautata hai. Iske aas-paas ka program numbers padhta hai aur tumhara function jo lautaye wo print karta hai.

Jawab banane ka achha tareeka: har naya digit string ke **end** me jodo, taaki string me jod ulta rahe, aur end me use **ek baar reverse** karo. Har digit aage jodna har baar poori string copy karta hai, aur 10^5 digits ke liye ye bahut dheema hai.

Strings ko `long long` ya `long` me mat badlo: 64-bit integer me sirf lagbhag 19 digits aate hain.
