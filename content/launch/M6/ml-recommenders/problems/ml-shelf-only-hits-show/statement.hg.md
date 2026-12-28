Ek film app har viewer ko films ki ek chhoti shelf dikhata hai. Uski weekly report kehti hai "75 percent viewers ne apni shelf ki film dekhi", aur team khush hai. Lekin chhoti films ki shikayat hai ki unhe koi kabhi dekhta hi nahi. Tumhe wahi hafta dobara padhna hai, paanch numbers ke saath.

Tumhe milta hai `views` (is hafte se **pehle** har film kitni baar dekhi gayi), `shelves` (har viewer ki ek row, us viewer ko dikhayi gayi films, sab alag) aur `watched` (wo ek film jo har viewer ne phir dekhi). Films ke number 0 se shuru hote hain. Viewer ek **hit** hai jab dekhi hui film uski apni shelf par ho.

**`audit_shelves(views, shelves, watched)` likho.** Paanch numbers isi kram mein return karo:

1. **Plain hit rate**: hits bhaag viewers.
2. **Fair hit rate**: jis viewer ne film $f$ dekhi uska wazan $w = \frac{1}{1 + \text{views}_f}$ hai, yaani kam dekhi film zyada ginti hai. Hits par $w$ ka sum, bhaag sab viewers par $w$ ka sum.
3. **Coverage**: sab films ka wo hissa jo kam se kam ek shelf par hai.
4. **Head share**: shelf ki sab jagahon ka wo hissa jis par head film hai. Films ko views ke hisaab se lagao, sabse zyada pehle, barabar ho to chhota number pehle. **Head** is kram mein aage ki sabse kam films hain jinke views milkar saare views ke **kam se kam aadhe** hon.
5. **Lazy hit rate**: plain hit rate agar har viewer ko ek hi shelf milti, us kram ki pehli `k` films, jahan `k` shelf ki lambai hai.

Agar pehla aur paanchva number paas paas hain, to app ne "jo mashhoor hai wahi dikhao" se zyada kuch khaas nahi seekha.
