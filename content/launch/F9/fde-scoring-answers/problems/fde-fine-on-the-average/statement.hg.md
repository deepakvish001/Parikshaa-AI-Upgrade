Ek recruitment desk schools mein posts bharta hai. Vendor ki report kehti hai: "Reader 90 percent resumes ke liye sahi hai." Par phone calls desk par Nafisa ko aate hain: "Main roz un resumes ko theek karti hoon jo log phone se photo khinch kar bhejte hain!" Test set mein zyada tar saaf PDF files thi. Asli zindagi mein zyada tar resumes photo hote hain.

**`score_by_kind(results, real, least, gap)` likho.**

- `results`: test set, dicts ki list jisme `kind` (jaise `"pdf"` ya `"photo"`) aur `right` (`True` ya `False`) hain.
- `real`: pichhle mahine har kind ke kitne resumes aaye, kind se number tak ka dict.
- `least`: jis kind ke results is se kam hain, use jaancha nahi ja sakta.
- `gap`: poore test set se kitne percent points neeche hona zyada hai.

Ek dict return karo jisme ho:

- `all`: poore test set mein sahi results ka percent.
- `kinds`: `results` ki har kind se uske apne percent tak ka dict.
- `too_few`: wo kinds jo `results` ya `real` mein hain aur jinke results `least` se kam hain, wo bhi jinka ek bhi nahi.
- `weak`: wo kinds jinke kam se kam `least` results hain, aur jinka percent `all` se `gap` points **ya zyada** kam hai.
- `real_life`: pichhle mahine ke resumes ke saath sahi results ka percent jiski hum ummeed karte hain. Har kind ka sahi hissa test set se aata hai, aur weight `real` mein uska number hai. `real` ki jin kinds ka ek bhi result nahi, unhe upar aur neeche dono jagah chhod do. Jo kind `real` mein nahi hai uska weight kuch nahi.

`too_few` aur `weak` lists `sorted` ke kram mein hain. Jawab ke saare percent poore numbers hain aur aadha upar jaata hai, par **comparison aur jod exact values se karo** aur round sirf bilkul ant mein. Jis percent ke neeche `0` ho wo `None` hai.
