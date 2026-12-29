Pehle upload ke baad block education officer ko 4,000 lines ki report mili, har galti ki ek line. Unhone use band kar diya. "Mujhe **ek page** do," unhone kaha. "Sabse badi wajah kya hai, aur usse kitne bachche ruke hain?"

**`one_page(findings, top)` likho.** `findings` dicts ki list hai jinmein `school`, `row`, `column` aur `problem` hain. Har school ne apni sheet bheji, isliye bachche ki pehchaan uska school **aur** row number dono hain: row 7 har sheet mein hoti hai.

- Ek **cause** matlab `column` aur `problem` saath mein: `phone` ke saath `empty` ek cause hai, `name` ke saath `empty` doosra.
- Kuch sheets par checker do baar chala, isliye wahi finding ek se zyada baar ho sakti hai. Ek cause mein ek bachcha ek hi baar gina jaata hai.

Ek dict return karo:

- `children`: kitne bachchon mein kam se kam ek finding hai;
- `causes`: pehle `top` causes, sabse bura pehle. Har ek dict hai jismein `column`, `problem`, `children` (kitno mein ye cause hai), `only` (unmein se kitno mein **koi aur** cause nahi, yaani ise theek karte hi row saaf ho jaati hai) aur `first` hain, yaani list mein is cause ki pehli finding ka `[school, row]`;
- `others`: pehle `top` ke baad ke saare causes ka ek dict: `causes`, wo kitne hain, aur `children`, kitne bachchon mein unmein se kam se kam ek hai.

Sabse bura pehle ka matlab: zyada `children` pehle; barabar ho to zyada `only` pehle; phir bhi barabar ho to `column` se, phir `problem` se, text ke kram mein.
