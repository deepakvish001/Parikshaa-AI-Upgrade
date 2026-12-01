Konkan railway par monsoon ki pehli tez baarish hai. Track ke points Ratnagiri station se metres me naape jaate hain. Din bhar gangmen control room ko ek ke baad ek reports bhejte hain. Report do numbers `l` aur `r` hai: point `l` se point `r` tak track paani me hai. Point `l` dooba hua hai, aur paani point `r` par rukta hai. Din me paani neeche nahi jaata, to har report sirf aur dooba hua track jodti hai.

Dooba hua track jo overlap karta hai ya **chhoota** hai, ek **stretch** me jud jaata hai. Agar ek report `[100, 250)` kehti hai aur doosri `[250, 400)`, to ek dooba hua stretch `[100, 400)` hai, do nahi. Koi report pehle se doobe track ke andar bhi pad sakti hai; tab kuch nahi badalta.

Control room me Mrs. Fernandes ek board rakhti hain jo hamesha sahi hona chahiye. **Har report ke baad alag-alag doobe stretches ki ginti aur doobe track ki kul lambai print karo.**

Function `floodReports(reports)` likho (C me: `add_report`, har report par ek baar call hota hai; Python me: `flood_reports`) jo har report ke baad ye do numbers de. Har report ke baad saari reports dobara merge karna bahut dheema hai jab `2 · 10^4` reports hon.
