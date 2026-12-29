Nikalo ki AI resume reader har kind ki file par kitni baar sahi hai, aur sach mein aane wali files ke mix par kitni baar.

Ek recruitment desk ke test set mein zyada tar saaf PDF files thi, isliye report achhi lagti hai. Asli resumes zyada tar phone ke photo hain.

**`score_by_kind(results, real, least, gap)` likho.**

- `results`: test set, dicts jinme `kind` (jaise `"pdf"` ya `"photo"`) aur `right` (`True` ya `False`) hain.
- `real`: kind se is number tak ka dict ki pichhle mahine kitne aaye.
- `least`: is se kam results wali kind ko jaancha nahi ja sakta.
- `gap`: poore test set se kitne percent points neeche hona zyada hai.

**Ek dict return karo** jisme ho:

- `all`: poore test set mein sahi results ka percent.
- `kinds`: `results` ki har kind se uske percent tak ka dict.
- `too_few`: `results` ya `real` ki kinds jinke results `least` se kam hain, ya ek bhi nahi.
- `weak`: kam se kam `least` results wali kinds jinka percent `all` se `gap` points **ya zyada** kam hai.
- `real_life`: kinds ke percents ka average, weight `real` mein unka number. Bina results wali kind ko jod aur weights dono se chhod do. Jo kind `real` mein nahi hai uska weight kuch nahi.

`too_few` aur `weak` `sorted` ke kram mein hain. Percent poore numbers hain aur aadha upar jaata hai, par **comparison aur jod exact values se karo** aur round sirf ant mein. Jis percent ke neeche `0` ho wo `None` hai.
