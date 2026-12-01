Window `l` ko kabhi peeche nahi le jaati. Ye tabhi safe hai jab left se ek item hataana baad me kabhi madad na kare. Positive numbers ke saath ye sach hai: item hataane se sum sirf ghat sakta hai.

Negative number isse tod deta hai. Ghaata hataane se sum **badhta** hai. Ghaata jodne se sum **ghatta** hai. To shrink bahut jaldi ruk sakta hai, ya aisa start phenk sakta hai jo baad me achha hota.

Harpreet highway par ek dhaba chalata hai. Uska rozana profit, sau rupayon me, `5 -6 4 3 -1 6` hai. Kam se kam 8 total wala dinon ka sabse chhota run kaunsa hai?

**Worked example 4** window ko brute force se milata hai. Window 6 kehti hai. Din 6 par total 11 hai. Wo 5 hataati hai, sum 6 par gir jaata hai, aur wo ruk jaati hai. Par agla -6 hataane se sum phir badhta. Asli jawab 3 din hai: `3 -1 6` milkar 8.

Din `-5 10` aur S = 10 ke liye window ko kabhi 10 ka sum nahi dikhta, to wo 0 kehti hai. Jabki akela din 10 kaafi hai. Sirf positive dinon ke saath, `3 7 2 6 4` aur S = 12, dono 3 par sahmat hain.

Negatives ke saath prefix sums use karo:

- "Sum theek S": prefix sums aur ek hash map, O(n).
- "Sum zyada se zyada S wala sabse lamba": prefix sums, chalta maximum aur binary search, O(n log n).
- "Sum kam se kam S wala sabse chhota": prefix sums aur monotonic deque, stage S5 me.

> **Note:** Window likhne se pehle poochho: "Agar ek stretch achha hai, to kya uske andar ka har stretch bhi achha hai?" Agar haan nahi keh sakte, to window galat ho sakti hai.
