Ek fishing harbour ka gate keeper har baar jab koi boat gate se guzarti hai, ek letter likhta hai: boat bahar jaaye to `O`, andar aaye to `I`. Poora register string `s` hai.

Letters ka ek block **sahi trip log** hai agar usme `O` aur `I` barabar hain, aur uske left end se padhte hue `I` ki ginti kabhi `O` ki ginti se badi nahi hoti.

Keeper kabhi kabhi laaparwah hota hai. Koi block **maanne layak** hai agar wo pehle se sahi trip log hai, ya uske **zyada se zyada ek** letter ko badalne par (`O` se `I`, ya `I` se `O`) ban jaata hai.

**Maanne layak blocks gino.** Block matlab padosi letters ka non-empty hissa. Alag jagah wale blocks alag gine jaate hain, chahe unke letters same hon.

Function `cleanStretches(s)` likho (Python aur C me: `clean_stretches`) jo ye ginti lautaye.
