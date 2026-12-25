Panchayat chunaav ki ginti lagbhag khatam hai. `n` candidates hain, aur candidate `i` ke paas ab tak `v[i]` votes hain. Box me theek `u` parchiyan baaki hain. Har parchi kisi ek candidate ka ek vote badhayegi, aur kisko milegi ye pata nahi.

Koi candidate **akela aakhri sthaan** par rehta hai agar saari `u` parchiyan ginne ke baad baaki har candidate ke votes usse **strictly zyada** hon. Sirf ek candidate ho to wahi aakhri hai.

**Aise candidates gino jo ab bhi akele aakhri sthaan par reh sakte hain**, baaki parchiyon ko bharne ke kam se kam ek tareeke me. Har candidate ko alag se check karo.

Function `possibleLast(n, u, v)` likho (Python aur C me: `possible_last`) jo ye ginti lautaye.
