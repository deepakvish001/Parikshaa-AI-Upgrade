**Sahi batwara chunne par, sabse kam kitne poore minute `T` me saare ballots sort ho sakte hain? Agar kabhi sort nahi ho sakte, to `-1` lautao.**

- Ek row me `n` post office hain. Office `i` me `x[i]` ballots aate hain aur wahan `w[i]` clerk hain.
- Ek clerk ek minute me ek ballot sort karta hai.
- Kaam shuru hone se pehle office `i` ke ballots ko office `i - 1`, office `i` aur office `i + 1` (jo office maujood hon) me kisi bhi tarah baanta ja sakta hai.
- Ballot isse door nahi ja sakta, aur sirf ek baar chalta hai. Le jaane me koi time nahi lagta.
- Phir saare clerk ek saath shuru karte hain aur parallel kaam karte hain.

Function `leastMinutes(n, x, w)` likho (Python aur C me: `least_minutes`) jo `T` ya `-1` lautaye.
