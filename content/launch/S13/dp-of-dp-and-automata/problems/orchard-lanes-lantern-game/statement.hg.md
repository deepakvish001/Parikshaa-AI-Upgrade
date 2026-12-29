**Saare `r · n` pattharon par signs lagane ke wo tareeke gino jinme Meera jeetti hai**, modulo `1000000007`.

- `r` galiyan hain, har ek me `n` patthar, number `1` se `n`. Har patthar par ek sign lagta hai.
- Signs ke `t` types hain. Type `i` ka sign **jumps** ka ek set batata hai, `1` se `4` tak ke numbers; set khaali bhi ho sakta hai.
- Har gali me ek lantern patthar `1` par hai. Meera aur Joy baari baari chalte hain, Meera pehle.
- Ek move me player ek gali chunta hai aur lantern ko patthar `s` se `s + j` par le jaata hai, jahan `j` patthar `s` ke sign ka ek jump hai. Lantern gali me rahe: `s + j ≤ n`.
- Jo koi lantern nahi hila sakta wo haarta hai. Dono saare signs dekhte hain aur sabse achha khelte hain.
- Do tareeke alag hain agar kisi patthar par alag type ke signs hain, chahe wo types same jumps batate hon.

Function `firstWins(n, r, types)` likho (Python aur C me: `first_wins`) jo ye number lautaye.
