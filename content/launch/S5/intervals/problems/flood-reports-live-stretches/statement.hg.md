Metres me naapi gayi railway track ki baadh ki reports ek ek karke aati hain. Har report ke baad alag alag flooded stretches ki ginti aur unki kul lambai print karo.

Ek report do numbers `l` aur `r` hai: point `l` se point `r` tak track paani me hai. Point `l` flooded hai, aur paani point `r` par ruk jaata hai. Paani kabhi utarta nahi, isliye har report sirf flooded track jodti hai.

Jo flooded track overlap ya **touch** karta hai wo ek **stretch** ban jaata hai: `[100, 250)` aur `[250, 400)` milkar ek stretch `[100, 400)` hain. Pehle se flooded track ke andar aayi report se kuch nahi badalta.

**Har report ke baad alag flooded stretches ki ginti aur flooded track ki kul lambai print karo.**

`floodReports(reports)` function likho (C me: `add_report`, har report par ek baar call hota hai; Python me: `flood_reports`) jo har report ke baad ye do numbers de. `2 · 10^4` reports hon to har report ke baad sab reports dobara merge karna bahut slow hai.
