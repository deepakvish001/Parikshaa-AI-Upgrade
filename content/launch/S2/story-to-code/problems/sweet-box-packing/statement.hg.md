Tumhe kuch orders milte hain, har ek sweets ki ginti. Teen tarah ke boxes hain:

- **big box** me theek **12** sweets;
- **medium box** me theek **6** sweets;
- **small cup** me **1** sweet.

**Greedy tarike se, bada box pehle** bharo: pehle jitne ho sakein big boxes, phir bache me jitne ho sakein medium boxes, aur har bachi sweet apne small cup me. Box kabhi aadha nahi hota.

Jaise, 47 mithaiyan 3 bade dibbe bharti hain (36 mithai). Bachi 11 mithaiyan 1 beech ka dibba bharti hain, aur aakhri 5 5 chhote cups me jaati hain: kul 9 dibbe.

**Har order ke liye print karo ki har tarah ke kitne dibbe chahiye, aur kul kitne dibbe.**

Function `packOrders(orders)` likho. Ise orders ka array (har order me mithaiyon ki ginti) milta hai, aur ye har order ke liye, usi kram me, chaar numbers lautata hai: bade dibbe, beech ke dibbe, chhote cups aur kul. Baaki program input padhta hai aur har order ki ek line print karta hai.

Order 0 mithaiyon ka bhi ho sakta hai: tab har ginti 0 hai. Order `10^18` mithaiyon jitna bada bhi ho sakta hai, jo 32-bit `int` me nahi aata.
