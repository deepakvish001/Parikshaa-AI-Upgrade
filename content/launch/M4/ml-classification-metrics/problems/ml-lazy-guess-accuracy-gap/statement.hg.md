Jaipur ka ek payment app har transfer ko ek **kind** deta hai, jo ek poora number hai. Jaise 0 matlab sahi, 1 matlab chori ka card aur 2 matlab nakli dukaan. Ek model har transfer ka kind guess karta hai. Uska boss khush hai: "Ye 100 mein se 97 baar sahi hai!"

Par lagbhag saare transfer sahi hote hain. Ek **aalsi guard** jo kabhi dekhta nahi, aur hamesha sabse aam kind bolta hai, wo bhi shayad utni hi baar sahi ho. Isliye hum teen numbers dekhte hain.

- Model ki **accuracy:** kitne hisse transfers mein guess sach ke barabar hai.
- **Lazy accuracy:** wahi hissa aalsi guard ke liye. Wo har baar ek hi kind bolta hai: jo `truth` mein sabse aam hai. Agar kai kinds barabar aam hon, to wo unmein se **sabse chhota** number bolta hai.
- Model ki **balanced accuracy:** har kind ka ek hit rate nikalo, phir unka seedha mean lo. Kind $k$ ka hit rate hai

$$h_k = \frac{\text{transfers of kind } k \text{ that were guessed as } k}{\text{transfers whose truth is } k}$$

Yahan sirf wo kinds gine jaate hain jo `truth` mein hain. Jo kind sirf `guess` mein hai, uska koi hit rate nahi hota aur wo mean mein nahi aata.

**`lazy_gap(truth, guess)` likho.** Dono poore numbers ke 1-D arrays hain, barabar lambai ke. Is kram mein chaar cheezein return karo: accuracy, wo kind jo aalsi guard bolta hai, lazy accuracy, aur balanced accuracy. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
