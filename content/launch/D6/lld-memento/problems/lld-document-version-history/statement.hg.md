**`History` class likho**, jo document ka har version sirf changes ke roop mein rakhe aur unme se koi bhi phir se bana sake.

Document mein naam wale sections hain, har ek mein ek word ka text. Ye diya hua hai:

- `Change(section, text)`: section mein ab ye text hai. Khaali text `""` ka matlab hai section mita diya gaya.
- `Vault`, ek interface jise program implement karta hai: `put(version, changes)` ek version ki list rakhta hai, purani list ki jagah; `get(version)` use return karta hai; `remove(version)`; `versions()` rakhe hue numbers deta hai, sabse chhota pehle.

`History(vault)` wahan se shuru hota hai jo vault mein hai. Vault mein kisi pehle wale `History` ke versions ho sakte hain; tab working copy sabse naya version hai, warna khaali hai.

- `write(section, text)` aur `erase(section)` working copy badalte hain. Aisa section na ho to `erase` `false` return karta hai, warna `true`.
- `now()` working copy deta hai: `section:text` wale texts, sections ke alphabetical kram mein.
- `commit()` naya version banata hai, jiska number sabse naye se ek zyada hai (pehla `1` hai), aur wo number return karta hai. Vault mein **sirf wahi jaata hai jo sabse naye version se alag hai**, har section ka ek change, alphabetical kram mein. Kuch alag na ho to kuch nahi rakhta aur `0` return karta hai.
- `rebuild(version)` us version ko `now()` ke roop mein deta hai; working copy waisi hi rehti hai. Program sirf vault wale versions maangta hai.
- `goTo(version)` working copy ko us version jaisa bana deta hai, vault mein na ho to `false`. Agla `commit()` ab bhi sabse naye se milaya jaata hai.
- `drop(version)` ek version hataata hai. Baaki sab pehle jaise hi banne chahiye. Isliye agle version ke changes theek wahi ho jaate hain jo ab usse pehle wale version se alag hai (koi na ho to khaali document se); wo list khaali bhi ho sakti hai. Sabse naya version drop nahi hota: `false`, aisa version na ho tab bhi.

Vault ki koi aur list nahi badalni chahiye. Python mein method ka naam `go_to` hai.
