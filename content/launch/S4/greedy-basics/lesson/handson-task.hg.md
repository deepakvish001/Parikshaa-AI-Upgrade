Mumbai ki ek dabbawala team ke paas n bicycles aur 2n tiffin crates hain. Har bicycle **theek 2** crates le jaati hai, aur har crate kisi na kisi bicycle par jaata hai. Bicycle ka load uske 2 crates ka kul weight hai. Sabse bhaari load wala rider sabse dheema hai, to team wo load jitna ho sake chhota chahti hai. **Sabse bhaari bicycle ka sabse chhota possible weight print karo.**

Input me pehli line par n aur doosri par 2n crate weights, grams me, hain. 1 ≤ n ≤ 10^4, aur har weight 1 se 10^9 tak ka integer hai. 1 integer print karo. Dhyaan do ki 2 crates 2 · 10^9 grams tak ke ho sakte hain, jo 32-bit `int` me fit nahi hota.

n = 3 aur weights `700 1500 1200 400 900 1100` ke liye `2000` print karo. Sorted, weights `400 700 900 1100 1200 1500` hain. Sabse halke ko sabse bhaari ke saath rakhne se 400 + 1500 = 1900, 700 + 1200 = 1900 aur 900 + 1100 = 2000 milta hai. Iski jagah padosiyon ko pair karne se 1200 aur 1500 saath aa jaate, 2700 ka load.

Ise lesson ke tools se karo: sort karo, phir kinaaron se pair banao, aur sabse bada pair sum lo. Code karne se pehle ek exchange se khud ko yakeen dilao: agar sabse halka crate kisi x ke saath hai aur sabse bhaari kisi y ke saath, to (sabse halka, sabse bhaari) aur (x, y) me swap karne se 2 loads me se bada wala kabhi bada nahi hota. Starter input padhta hai; jo line 0 print karti hai use badlo.
