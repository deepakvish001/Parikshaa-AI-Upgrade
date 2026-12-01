Kai 800 jawab minimum, maximum, ya unka antar hote hain. "Tum numbers sirf ghata sakte ho; sabko kam se kam steps me barabar karo": koi number badh nahi sakta, to har number minimum tak aata hai, aur jawab hai (a[i] − min) ka sum.

Jab input ka order maayne nahi rakhta, **sort** karo. Sort ke baad sabse achhe choices aksar paas-paas baithte hain. k numbers aise chunne ho ki sabse bade aur sabse chhote ka gap sabse kam ho, to sorted order me k padosi lo (hal kiya udaharan 2 ise prove karta hai).

**Simple greedy** bhi yahin aata hai: "jo sabse bada sikka fit ho wo lo", "sabse chhota kaam pehle". Greedy tab tak guess hai jab tak wajah na do. Aam wajah ek exchange hai: koi bhi best jawab lo, uske 1 choice ko greedy choice se badlo, aur dikhao ki wo bura nahi hota.

Minimum ke liye 1 pass O(n) hai; sort O(n log n) hai, n 2·10^5 tak theek.

**Khud se poochne wala pehla sawaal:** "Kya input ka order maayne rakhta hai? Agar nahi, to sort ke baad jawab kaisa dikhta hai?"
