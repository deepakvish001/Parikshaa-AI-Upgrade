**`n` circles ke tree par wo circles gino jahan Asha apna pehla pawn rakhkar bhi jeet sakti hai.**

Circles `n - 1` lines se jude hain, aur kisi bhi do ke beech theek ek raasta hai. Line se jude circles **neighbours** hain.

Asha ke paas white pawns hain aur Bharat ke paas black. Dono baari baari chalte hain, Asha pehle. Har baari me khiladi apne rang ka ek pawn khaali circle par rakhta hai. Pawns hilte nahi aur koi baari chhod nahi sakta. Har circle par pawn aate hi game khatam.

Circle **safe** hai agar us par white pawn hai ya kam se kam ek neighbour par hai. Ant me har circle safe ho to Asha jeetti hai, nahi to Bharat. Dono sabse achha khelte hain.

`firstCircles(n, parent)` likho (Python aur C me: `first_circles`) jo ye ginti lautaye.
