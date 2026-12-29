**`one_page(findings, top)` likho**: findings ki lambi list se sabse bade causes nikaalo, aur har ek se kitne bachche ruke hain.

Block education officer ko 4,000 lines ki report mili, har galti ki ek line, aur unhone use band kar diya. Unhe **ek page** chahiye.

`findings` dicts ki list hai jinmein `school`, `row`, `column` aur `problem` hain. Har school ne apni sheet bheji, isliye bachche ki pehchaan uska school **aur** row number saath mein hai.

- Ek **cause** matlab `column` aur `problem` saath mein: `phone` ke saath `empty` ek cause hai, `name` ke saath `empty` doosra.
- Wahi finding ek se zyada baar ho sakti hai. Ek cause mein ek bachcha ek hi baar gina jaata hai.

**Ek dict return karo**:

- `children`: kitne bachchon mein kam se kam ek finding hai;
- `causes`: pehle `top` causes, sabse bura pehle, har ek dict jismein
  - `column` aur `problem`;
  - `children`: kitno mein ye cause hai;
  - `only`: unmein se kitno mein **koi aur** cause nahi, yaani ise theek karte hi row saaf ho jaati hai;
  - `first`: list mein is cause ki pehli finding ka `[school, row]`;
- `others`: pehle `top` ke baad ke saare causes ka ek dict: `causes`, wo kitne hain, aur `children`, kitne bachchon mein unmein se kam se kam ek hai.

Sabse bura pehle ka matlab: zyada `children` pehle, phir zyada `only`, phir `column` se, phir `problem` se, dono text ke kram mein.
