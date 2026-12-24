Mandir tak ki sadak par stops `0` se `n` tak numbered hain. Tum stop `0` se shuru karte ho, aur mandir stop `n` par hai. Is sadak ke shared auto **sirf aage** jaate hain, aur har ride **theek `a` stops ya theek `b` stops** ki hoti hai.

Jab bhi tum stop `i` par utarte ho, us stop ki fee `fee[i]` deni padti hai. Dono tarah ki ride kisi bhi kram me, jitni baar chaho le sakte ho, lekin stop `n` se aage kabhi nahi utar sakte.

**Theek stop `n` par utarne ki sabse kam total fee batao.** Agar rides ki koi bhi series theek wahan khatam nahi hoti, to jawab `-1` hai.

Function `cheapestTrip(n, a, b, fee)` likho (Python aur C me: `cheapest_trip`) jo ye lautaye.
