Nikalo ki do logon ne ek hi sawaal ko kitni baar ek hi label diya, aur wo kaunse labels aapas mein mila dete hain.

Crop advice line ke do agronomist har kisaan ke sawaal ka topic likhte hain. Wo sehmat nahi, to unki sheet se kisi AI helper ko number nahi diye ja sakte.

**`compare_sheets(first, second)` likho.** Har sheet rows `{"q": ..., "label": ...}` ki list hai, usi kram mein jismein wo type hui.

1. Har label saaf karo: dono siron ke spaces hatao aur small letters mein karo. Jis row ka label `null` hai ya iske baad khaali hai, use chhod do.
2. Jab ek sheet mein ek hi `q` ki kai rows bachi hon, to unmein se **aakhri** maani jaati hai.
3. Sirf un sawaalon ko milao jinka label **dono** sheets mein hai.

Ek dict **return karo** jismein ho:

- `both`: kitne sawaal milaaye gaye;
- `same`: unmein se kitnon par labels barabar hain;
- `percent`: `both` mein se `same`, poore percent mein, aadha upar round karke; `both` `0` ho to `null`;
- `mixed`: jin sawaalon par labels alag hain, unke liye labels ki har jodi ki ek list `[label, label, times]`.

Jodi ke dono labels alphabetical order mein aate hain; kisne kya kaha, isse fark nahi padta. Sabse zyada `times` wali jodi pehle; barabar ho to pehle label ke alphabetical order se, phir doosre ke.
