Do paaye badal do aur jawab badal jaate hain. Ye seedhi theek dikhti hai aur galat hai:

```text
if (marks >= 50)      → C
else if (marks >= 75) → B      (never reached)
else if (marks >= 90) → A      (never reached)
```

95 ke liye pehla paaya `>= 50` pehle hi sach hai, isliye `C` chhapta hai. B aur A ke paaye kabhi nahi chal sakte. **"Kam se kam" wale niyamon me sabse oonchi seema se shuru karke neeche jao.** ("Zyada se zyada" wale niyamon me, jaise Udaharan 5 ke bill slab, sabse neeche se shuru karo.)

Kisi bhi seedhi ke do check:

1. **Har value kahin pahunche:** har band ke andar ki ek value test karo.
2. **Siron ki values sahi band me jaayein:** har seema bilkul (90, 75, 50) aur uske ek neeche (89, 74, 49) test karo.
