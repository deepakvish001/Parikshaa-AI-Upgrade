Ek pump company ke manuals har 300 words par kaat diye gaye, jahan bhi wo padta ho. Isliye "Changing the seal" ek part ke ant mein shuru hota hai, housing ke paint ke saath, aur agle mein khatam. Chat ke jawab beech mein ruk jaate hain. Par kuch chapters ek page ke hain aur kuch chaalis pages ke, isliye sirf headings par kaatne se bhi kaam nahi chalega.

**`cut_manual(lines, size)` likho.** `lines` upar se neeche tak manual hai, har line `[level, text]`: level 1, 2, 3 … **heading** hai (1 sabse badi), level 0 **paragraph** hai. Pehli line heading hai.

- Heading ka **section** wo heading aur uske baad ka sab kuch hai, agli barabar level ki ya usse badi (chhote level number wali) heading tak, ya ant tak.
- Section ke **words** uske paragraphs ke words hain, uski chhoti headings ke neeche wale paragraphs ke bhi. Headings nahi gini jaati.

Har section ko in niyamon se kaato, manual ke upar se ant tak:

1. Jis section mein koi word nahi, uska koi part nahi.
2. Zyada se zyada `size` words wala section **ek part** hai, apni chhoti headings aur unke paragraphs ke saath.
3. Usse bada section khola jaata hai. Pehle uske **apne** paragraphs aate hain, yaani pehli chhoti heading se pehle wale: unhe ek ke baad ek parts mein daalo, jitne poore paragraphs `size` words mein aa sakein. Phir seedhe uske andar ka har section aata hai, ek ke baad ek, aur us par yahi niyam phir lagte hain.
4. `size` se zyada words wala paragraph kahin nahi aa sakta. Use apne alag parts milte hain, `size` words ke, aakhri mein jo bacha. Agla paragraph naya part shuru karta hai.

Parts ki list lautao. Part ek dict hai: `head`, us section ki heading jisse wo kata, aur `lines`, usme ke texts, kram se. Niyam 2 mein `lines` mein paragraphs aur chhoti headings hoti hain, par khud `head` nahi.
