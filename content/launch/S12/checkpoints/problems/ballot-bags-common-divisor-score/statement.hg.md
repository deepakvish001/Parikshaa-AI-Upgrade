**`n` bundles ko bags me baanto aur saare bags par (bag ki value minus `C`) ka sabse bada possible total batao.** Jawab negative bhi ho sakta hai.

- Bundles ek line me hain. Bundle `i` me `a_i` parchiyan hain.
- Har bag me kuch padosi bundle jaate hain, kam se kam ek aur zyada se zyada `L`. Har bundle theek ek bag me jaata hai.
- Bag ginne ke liye tum same size ki dheriyan banate ho, aur kisi dheri me do bundles ki parchiyan nahi milti.
- Bag ki value sabse bada possible dheri size hai: uske parchi numbers ka **greatest common divisor** (sabko divide karne wala sabse bada number).
- Har bag seal karne ka kharcha `C` hai.

Function `bestScore(n, L, C, a)` likho (Python aur C me: `best_score`) jo sabse bada total lautaye.
