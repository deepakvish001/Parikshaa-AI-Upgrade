Ek pahadi ilake me `n` gaon aur `n - 1` sadkein hain. Gaon `1` check post hai. Baaki har gaon `v` se ek sadak uske **upar wale gaon** `parent[v]` tak jaati hai, aur upar jaate hue hamesha gaon `1` aata hai.

Ek patrol gaon `1` se shuru hota hai, sadkon par chalta hai aur har gaon jaata hai. Wo ek niyam maanta hai: kisi sadak se neeche utarne ke baad **wo us sadak se wapas upar tabhi aata hai jab us sadak ke neeche ka har gaon dekh chuka ho**. Kisi gaon ki neeche wali sadkein patrol kisi bhi order me le sakta hai.

Ek logbook `log` me saare `n` gaon, har ek ek baar, kisi order me likhe hain. Log **mumkin** hai agar ye theek wahi order ho sakta hai jisme aisa patrol gaon pehli baar dekhta hai.

Clerk logbook sudhaarta rehta hai. `q` sudhaar hote hain: sudhaar `(i, j)` positions `i` aur `j` ki entries ko aapas me badal deta hai (positions 1 se shuru). Sudhaar ek ke baad ek bane rehte hain.

**Har sudhaar ke baad batao ki ab logbook mumkin hai ya nahi.**

Function `checkLog(n, parent, log, swaps)` likho (Python aur C me: `check_log`) jo har sudhaar ke liye logbook mumkin ho to `1`, nahi to `0` lautaye.
