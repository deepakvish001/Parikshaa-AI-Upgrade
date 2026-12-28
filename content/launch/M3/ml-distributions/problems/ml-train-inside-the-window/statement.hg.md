Ek train minute $a$ aur minute $b$ ke beech kabhi bhi aati hai ($a < b$), aur is window ka koi hissa doosre se zyada sambhav nahi hai. Minute timetable ke samay se gine jaate hain, isliye negative minute ka matlab hai pehle aana.

Samay kuch gini chuni values ki list nahi hai, isliye hum har ek pal ko alag chance nahi dete. Hum window ke upar ek seedhi, barabar oonchai ki line kheenchte hain. **Density** yahi oonchai hai, aur line ke neeche ka area hi chance hai:

- Poora area 1 hona chahiye, isliye window ke andar, **dono sire shaamil**, density $\frac{1}{b - a}$ hai. Bahar 0 hai.
- $F(x)$ wo chance hai ki train minute $x$ tak aa chuki hai: $x$ ke baayein ka area. $a$ tak ye 0 hai aur $b$ se aage 1.

Aane ke minute ka mean window ka beech hai. Uska variance $\frac{(b - a)^2}{12}$ hai; ise aise hi use karo.

**`window_facts(a, b, x)` likho.** `a` aur `b` floats hain aur `x` minutes ka 1-D float array hai. Chaar cheezein isi kram mein return karo: mean, variance, `x` ki har jagah par density ka array, aur `x` ki har jagah par $F$ ka array. `x` ko mat badalna.
