Sections `n` nodes ka tree banate hain: section `1` root hai, aur section `i > 1` section `parent[i]` ke andar hai. Section `i` ki shelf par ek title `title[i]` ki `copies[i]` copies hain; ek hi title kai sections me ho sakta hai. **Har section ka score batao.**

- Section ka stock uski apni shelf aur neeche ke saare sections ki shelves ka sab kuch hai.
- Ek hi title ki copies jodi jaati hain.
- **Score** wo sabse bada `s` hai jiske liye stock me kam se kam `s` alag titles ki kam se kam `s` copies hon.

Function `sectionScores(n, parent, title, copies)` likho (Python aur C me: `section_scores`) jo sections `1, 2, ..., n` ke scores lautaye.
