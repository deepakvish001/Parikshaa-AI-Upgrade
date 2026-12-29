Film recommendations ke ek hafte ka paanch numbers se audit karo, sade hit rate se aage.

Tumhe `views` (is hafte se **pehle** har film ke views), `shelves` (har viewer ko dikhai alag films ki row) aur `watched` (har viewer ne phir jo ek film dekhi) milte hain. Films 0 se numbered. Viewer **hit** hai jab dekhi film uski shelf par ho.

**`audit_shelves(views, shelves, watched)` likho.** Isi kram mein **paanch numbers return karo**:

1. **Plain hit rate**: hits bhaag viewers.
2. **Fair hit rate**: film $f$ dekhne wale viewer ka wazan $w = \frac{1}{1 + \text{views}_f}$; hits par $w$ ka jod bhaag saare viewers par $w$ ka jod.
3. **Coverage**: saari films ka wo hissa jo kam se kam ek shelf par hai.
4. **Head share**: saari shelf jagahon ka wo hissa jahan head film hai. Films ko views se sort karo, zyada pehle, tie mein chhota number pehle. **Head** is order ke aage se wo sabse kam films hain jinke views milkar saare views ke **kam se kam aadhe** hon.
5. **Lazy hit rate**: plain hit rate agar har viewer ko usi order ki pehli `k` films milti, `k` shelf ki lambai.

Pehla aur paanchva paas hon to app ne "jo famous hai dikhao" se zyada kuch nahi seekha (jaise "75 percent ne apni shelf se dekha" ka koi matlab na ho).
