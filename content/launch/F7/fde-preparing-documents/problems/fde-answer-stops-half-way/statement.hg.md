Service manual ko uske sections ke hisaab se zyada se zyada `size` words ke parts mein kaato.

Ek pump company ke manuals har 300 words par kaate gaye, isliye chat "Changing the seal" ke beech mein ruk jaati hai. Sirf headings se kaam nahi chalta: chapters ek page ke bhi hain, chaalis ke bhi.

**`cut_manual(lines, size)` likho.** `lines` upar se neeche tak manual hai, har line `[level, text]`: level 1, 2, 3 … **heading** hai (1 sabse badi), level 0 **paragraph** hai. Pehli line heading hai.

- Heading ka **section** wo heading aur uske baad ka sab kuch hai, agli barabar ya badi (chhote number wali) heading tak, ya ant tak.
- Section ke **words** uske saare paragraphs ke words hain, chhoti headings ke neeche walon ke bhi. Headings nahi gini jaati.

Upar se neeche:

1. Jis section mein koi word nahi, uska koi part nahi.
2. Zyada se zyada `size` words wala section **ek part** hai.
3. Usse bada section khola jaata hai. Pehle uske **apne** paragraphs, yaani pehli chhoti heading se pehle wale: har part mein jitne poore paragraphs `size` words mein aa sakein. Phir seedhe uske andar ke har section par yahi niyam lagte hain.
4. `size` se zyada words wale paragraph ko `size` words ke apne alag parts milte hain, aakhri mein jo bacha. Agla paragraph naya part shuru karta hai.

**Parts ki list return karo**, har part ek dict: `head`, us section ki heading jisse wo kata, aur `lines`, uske texts kram se. Niyam 2 mein `lines` mein paragraphs aur chhoti headings hoti hain, par `head` nahi.
