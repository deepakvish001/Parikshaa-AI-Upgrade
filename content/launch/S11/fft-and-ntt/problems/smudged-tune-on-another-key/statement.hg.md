Ek radio station ke paas ek lambe gaane ki notation hai: `n` notes, har note `1` se `50` tak ka number. Kuch jagahein dhabbe wali hain aur `0` likhi hain. Ek shrota `m` notes ki chhoti dhun usi roop me bhejta hai, usme bhi dhabbe ho sakte hain.

Singer dhun ko ooncha ya neecha gaa sakta hai: har note me **ek hi** poora number `d` (positive, negative ya zero) juda hota hai.

Dhun start `s` par **fit** hoti hai agar koi ek number `d` aisa ho ki har us jagah `j` par `song[s+j] = tune[j] + d` ho jahan dono notes padhne layak hain (`0` nahi). Dhabbe wali note kisi se bhi mel khaati hai.

**Wo saare start `s` (1 se) batao jahan dhun fit hoti hai.**

Function `tuneStarts(song, tune)` likho (Python aur C me: `tune_starts`) jo ye starts badhte kram me lautaye.
