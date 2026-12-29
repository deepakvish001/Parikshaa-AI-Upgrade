**String `s` ke maanne layak blocks gino.**

- `s` me sirf `O` aur `I` letters hain.
- Block matlab padosi letters ka non-empty hissa.
- Block **sahi trip log** hai agar usme `O` aur `I` barabar hain, aur uske left end se padhte hue `I` ki ginti kabhi `O` ki ginti se badi nahi hoti.
- Block **maanne layak** hai agar wo pehle se sahi trip log hai, ya uske **zyada se zyada ek** letter ko badalne par (`O` se `I`, ya `I` se `O`) ban jaata hai.
- Alag jagah wale blocks alag gine jaate hain, chahe unke letters same hon.

Function `cleanStretches(s)` likho (Python aur C me: `clean_stretches`) jo ye ginti lautaye.
