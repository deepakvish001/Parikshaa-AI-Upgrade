Ek sadak par `n` post office ek row me hain. Chunaav ki raat office `i` me `x[i]` postal ballots aate hain, aur wahan `w[i]` clerk hain. Ek clerk ek minute me ek ballot sort karta hai.

Kaam shuru hone se pehle office `i` ke ballots ko office `i - 1`, office `i` aur office `i + 1` (jo office maujood hon) me kisi bhi tarah baanta ja sakta hai. Ballot isse door nahi ja sakta, aur sirf ek baar chalta hai. Van ko koi time nahi lagta. Phir saare clerk ek saath shuru karte hain aur parallel kaam karte hain.

**Sahi batwara chunne par, sabse kam kitne poore minute `T` me saare ballots sort ho sakte hain?**

Function `leastMinutes(n, x, w)` likho (Python aur C me: `least_minutes`) jo `T` lautaye, ya `-1` agar saare ballots kabhi sort nahi ho sakte.
