Sheher apne flyovers ko jod kar ek ooncha network banata hai, jisme `n` junctions aur `m` one-way ramps hain. Har junction par kisi oonchai par ek deck hota hai, jo centimetre me ek poora number hai.

Kuch junctions par deck pehle se bana hai, aur uski oonchai `h[i]` nahi badal sakti. Baaki junctions par engineers koi bhi poora number oonchai chun sakte hain; wo saare bane hue decks se neeche ya upar bhi ho sakta hai.

Ramp `i` junction `u` se junction `v` tak jaata hai. Us par trucks fuel jalate hain, aur sheher ka kharch dono decks par depend karta hai:

- agar `v` ka deck `u` ke deck se ooncha hai, to farq ke har centimetre par ramp ka kharch `up` rupaye hai;
- agar `v` ka deck `u` ke deck se neecha hai, to farq ke har centimetre par ramp ka kharch `down` rupaye hai;
- agar dono decks ek hi oonchai par hain, to ramp ka koi kharch nahi.

**Baaki oonchaiyan aise chuno ki saare ramps ka total kharch sabse kam ho, aur wo total print karo.**

Bane hue decks me zyada se zyada `16` alag oonchaiyan hoti hain.

Function `cheapestDecks(n, height, ramps)` likho (Python aur C me: `cheapest_decks`) jo sabse chhota total lautaye.
