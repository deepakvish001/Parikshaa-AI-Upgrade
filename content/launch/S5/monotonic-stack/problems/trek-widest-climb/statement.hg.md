Class 10 ka trekking camp Triund trail par chalta hai. Guide, Pema didi, chalne ke kram me har checkpoint ki altitude likhti hain: `a[1], ..., a[n]`.

Ek **chadhaai** checkpoints ka ek pair `i < j` hai jisme baad wala checkpoint pehle wale jitna **kam se kam ooncha** ho: `a[i] ≤ a[j]`. Unke beech ka raasta kaise bhi upar-neeche ja sakta hai; sirf do ends maayne rakhte hain. Chadhaai ki **width** `j − i` hai, dono checkpoints ke beech ke kadam.

**Har trek ke liye sabse chaudi chadhaai ki width print karo.** Agar trek me koi chadhaai hi nahi, to 0 print karo.

Function `widestClimb(a)` (Python aur C me: `widest_climb`) likho jo ek trek ke liye ye width lautaye. Start ke bilkul barabar altitude wala end bhi ginta hai. `10^5` checkpoints par har pair jaanchna bahut dheema hai; stack use karo.
