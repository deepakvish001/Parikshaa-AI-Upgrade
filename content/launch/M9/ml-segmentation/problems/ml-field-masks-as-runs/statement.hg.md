Satellite picture mein das lakh rows aur das lakh columns ho sakte hain. Uske khet ke masks (1 yaani khet, 0 yaani nahi) kabhi pixel by pixel nahi rakhe jaate. Wo **runs** ki tarah rakhe jaate hain.

Mask ko **column by column** padho: pehla column upar se neeche, phir doosra column, aur aage. Likho ki barabar values ka har tukda kitna lamba hai. Pehla number hamesha **0s** ginta hai, doosra 1s, teesra phir 0s, aur aise hi baari baari. Agar sabse pehla pixel 1 hai, to pehla number `0` hai.

Jaise `0 1 1` aur `0 1 0` rows wala mask `0 0 1 1 1 0` padha jaata hai, aur uske runs `2 3 1` hain.

**Teen functions likho.**

1. `to_runs(mask)`: `mask` `(H, W)` shape ka integer array hai. Uske runs 1-D array mein return karo. Sirf pehla number `0` ho sakta hai, aur runs us aakhri tukde par khatam hote hain jo sach mein hai.
2. `to_mask(runs, H, W)`: wapasi ka raasta. Mask ko `(H, W)` shape ke 0 aur 1 wale array mein return karo.
3. `compare_runs(a, b)`: **ek hi** size ke do masks ke runs, do 1-D arrays. Chaar cheezein return karo: pehle mask mein 1s ki ginti, doosre mein 1s ki ginti, un pixels ki ginti jo dono mein 1 hain, aur IoU, jo hai

$$\text{IoU} = \frac{\text{pixels that are 1 in both}}{\text{pixels that are 1 in at least one}}$$

yaani dono ka common hissa, bhaag wo sab jo dono mein se koi bhi mask dhakta hai. Agar kisi bhi mask mein 1 nahi hai, to IoU `1` hai.

`to_mask` aur `compare_runs` ko mile runs alag alag tools se aate hain, isliye unmein `0` **kahin bhi** ho sakta hai: `3 0 2` yaani paanch 0s. `compare_runs` wale masks mein $10^{12}$ pixels ho sakte hain, kholne ke liye bahut zyada. Inputs ko mat badalna.
