Crop advice line ke AI helper ko test karne se pehle do agronomist har kisaan ke sawaal ka sahi topic likhte hain. Agar wo dono hi sehmat nahi, to unki sheet se kisi helper ko number nahi diye ja sakte. Line chalane wali Meera jaanna chahti hai ki dono kitni baar sehmat hain aur **kya cheez mila dete hain**.

**`compare_sheets(first, second)` likho.** Har sheet rows `{"q": ..., "label": ...}` ki list hai, usi kram mein jismein wo type hui.

- Har label saaf karo: dono siron ke spaces hatao aur small letters mein karo. Jo label `null` hai ya iske baad khaali hai, wo kuch nahi kehta: us row ko aise maano jaise wo hai hi nahi.
- Jab ek sheet mein ek hi `q` ki kai rows par label ho, to unmein se **aakhri** maani jaati hai. Usne apna mann badla.
- Sirf un sawaalon ko milao jinka label **dono** sheets mein hai.

Ek dict lautao jismein ho:

- `both`: kitne sawaal milaaye gaye;
- `same`: unmein se kitnon par labels barabar hain;
- `percent`: `both` mein se `same`, poore percent mein, aadha upar round karke; `both` `0` ho to `null`;
- `mixed`: jin sawaalon par labels alag hain, unke liye labels ki har jodi ki ek list `[label, label, times]`. Kisne kya kaha, isse fark nahi padta: dono labels alphabetical order mein aate hain. Sabse zyada `times` wali jodi pehle; barabar ho to pehle label ke alphabetical order se, phir doosre ke.
