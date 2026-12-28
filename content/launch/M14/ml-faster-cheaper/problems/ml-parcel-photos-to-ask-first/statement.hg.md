Ek parcel company ka app photo dekh kar har tarah ke damage ka chance batata hai. Aaj ek insaan sirf `b` photos check kar sakta hai, aur model un jawabon se seekhega. Ek hi shak wali photo ki das copy poochne se model ek hi baat seekhta hai, isliye photos ek doosre se alag bhi honi chahiye.

Photo `i` ke liye `chances[i]` mein whole numbers hain jinka jod 1000 hai (hazaar mein se hisse), har tarah ke liye ek. Uska **margin** hai sabse bada number minus doosra sabse bada. Sabse bada number do baar aaye to margin 0 hai. `places[i]` photo ko ek point ke roop mein deta hai; milti julti photos paas hoti hain.

Photos ko **line** mein lagao: sabse chhota margin pehle, aur margin barabar ho to chhota index pehle. Phir:

1. **Pehla chakkar.** Line mein aage badho. Photo tab lo jab ab tak li gayi **har** photo se uski Euclidean distance kam se kam `d` ho. Warna use chhod kar aage badho. `b` photos ho jaayein to ruk jao.
2. **Doosra chakkar.** Agar line khatam hui aur `b` se kam photos mili, to line mein ek baar phir chalo aur chhodi hui photos lo, distance dekhe bina, jab tak `b` na ho jaayein.

**`photos_to_ask(chances, places, b, d)` likho.** `chances` shape `(n, c)` ka integer array hai aur `places` shape `(n, k)` ka integer array. `b` photos ke index **usi kram mein** return karo jismein wo li gayin, aur ye bhi ki unmein se kitni pehle chakkar se aayin. Inputs ko mat badalna.

20000 photos ho sakti hain aur `b` 1200 tak ho sakta hai. Tab har photo aur ab tak li gayi har photo par plain Python loop bahut dheema hai.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
