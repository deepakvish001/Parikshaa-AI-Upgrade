Salma ke kele ke stall ne lagataar `n` din likha ki roz kitne pieces bike. Ab use agle 14 din ka order dena hai.

Uske din ek jaise nahi hain: hafte ke kuch din hamesha doosron se behtar hote hain, aur mahinon mein stall dheere dheere badhta ya ghatta hai. Aur kuch din ajeeb hote hain. Festival ya shaadi ke din usne aam se kai guna becha, aur baarish ya hadtaal ke din kuch nahi. In dinon ka koi calendar nahi rakha gaya, aur unmein se ek aakhri hafte mein bhi ho sakta hai. Agle 14 din mein aisa koi din nahi hai.

**`next_fortnight(sales)` likho.** `sales` roz ki bikri ka float array hai, `n` din ka, sabse purana pehle. 14 numbers return karo: din $n+1$ se $n+14$ tak jitni bikri tum sochte ho. Inka whole number hona zaroori nahi.

Tumhare numbers $\hat y_1, \dots, \hat y_{14}$ aur asli bikri $y_1, \dots, y_{14}$ ho, to case ki galti kul bikri ke saamne naapi jaati hai:

$$E = \frac{\sum_{h=1}^{14} |\hat y_h - y_h|}{\sum_{h=1}^{14} y_h}$$

**Bar: file ke cases par $E$ ka mean zyada se zyada `0.06`.** Asli bikri bhi roz thoda hilti hai, isliye galti 0 tak nahi ja sakti. Koi bhi tareeka chalega, aur tumhara output dikhaye gaye output jaisa hona zaroori nahi. Har case ek alag stall hai.

Function ke aas paas ka program cases padhta hai aur tumhare numbers print karta hai.
