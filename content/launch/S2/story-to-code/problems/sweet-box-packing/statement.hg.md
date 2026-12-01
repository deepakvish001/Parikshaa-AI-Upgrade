Kolkata ki Ganguly Sweets chhote-bade har order ke liye rosogolla pack karti hai, ek parivaar se lekar poori company ke tyohaar ke tohfon tak. Dukaan me teen tarah ke dibbe hain:

- ek **bada dibba** jisme theek **12** mithaiyan aati hain;
- ek **beech ka dibba** jisme theek **6** mithaiyan aati hain;
- ek **chhota cup** jisme **1** mithai aati hai.

Packer hamesha **greedy tareeke se, sabse bade dibbe se** kaam karta hai: wo jitne bade dibbe bhar sakta hai bharta hai, phir bachi mithaiyon se jitne beech ke dibbe bhar sake, aur har bachi mithai ko apne chhote cup me rakhta hai. Koi dibba kabhi aadha bhara nahi hota.

Jaise, 47 mithaiyan 3 bade dibbe bharti hain (36 mithai). Bachi 11 mithaiyan 1 beech ka dibba bharti hain, aur aakhri 5 5 chhote cups me jaati hain: kul 9 dibbe.

**Har order ke liye print karo ki har tarah ke kitne dibbe chahiye, aur kul kitne dibbe.**

Function `packOrders(orders)` likho. Ise orders ka array (har order me mithaiyon ki ginti) milta hai, aur ye har order ke liye, usi kram me, chaar numbers lautata hai: bade dibbe, beech ke dibbe, chhote cups aur kul. Baaki program input padhta hai aur har order ki ek line print karta hai.

Order 0 mithaiyon ka bhi ho sakta hai: tab har ginti 0 hai. Order `10^18` mithaiyon jitna bada bhi ho sakta hai, jo 32-bit `int` me nahi aata.
