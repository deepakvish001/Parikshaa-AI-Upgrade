`n` phone towers hain. Har tower `u` apne paas aaye ping ko ek tay tower `next[u]` ko aage bhejta hai. Tower khud ko bhi bhej sakta hai. Bhejne me theek 1 second lagta hai.

Tumhe `q` alag sawaalon ke jawab dene hain. Har sawaal me:
- ping `A` second `0` par tower `a` par hai;
- ping `B` second `d` par tower `b` par banta hai;
- uske baad dono pings har second ek baar aage badhte hain.

**Har sawaal ke liye wo pehla second batao jab dono pings maujood hon aur ek hi tower par hon.** Agar aisa kabhi nahi hota, to jawab `-1` hai.

Ulti disha me jaate hue link par cross karne wale pings nahi gine jaate: unhe ek hi second par ek hi tower par hona chahiye. Second `d` se pehle ping `B` maujood nahi hai.

Function `meetTimes(n, next, queries)` likho (Python aur C me: `meet_times`) jo har sawaal ka jawab lautaye.
