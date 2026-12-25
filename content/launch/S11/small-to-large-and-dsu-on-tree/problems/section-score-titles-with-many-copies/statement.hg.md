Ek library apna stock `n` sections ke tree me rakhti hai. Section `1` root hai, aur section `i > 1` section `parent[i]` ke andar hai. Section `i` ki apni shelf par ek hi title `title[i]` ki `copies[i]` copies hain. Ek hi title kai sections ki shelf par ho sakta hai.

Kisi section ka stock uski apni shelf aur uske neeche ke saare sections ki shelves ka sab kuch hai. Ek hi title ki copies jodi jaati hain. Section ka **score** wo sabse bada `s` hai jiske liye stock me kam se kam `s` alag titles ki kam se kam `s` copies hon.

**Har section ka score batao.**

Function `sectionScores(n, parent, title, copies)` likho (Python aur C me: `section_scores`) jo sections `1, 2, ..., n` ke scores lautaye.
