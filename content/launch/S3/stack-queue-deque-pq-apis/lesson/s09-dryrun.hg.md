Hum haath se likhe ek min-heap ko, wahi structure jo `priority_queue` aur `PriorityQueue` ke andar baitha hai, 9 operations me follow karte hain. Har ek ke baad array dikhaya gaya hai. Index i ke children 2i + 1 aur 2i + 2 hain, aur parent (i − 1) / 2 hai.

- **push** x ko ant me rakhta hai, phir use **upar sift** karta hai: jab tak x apne parent se chhota hai, dono swap karo.
- **pop** a[0] leta hai, aakhri element ko index 0 par laata hai, phir use **neeche sift** karta hai: chhote child se swap karo jab tak wo child chhota hai.

3 cheezein dekho. Har operation zyada se zyada lagbhag log₂ n swaps karta hai. Sabse chhoti value hamesha index 0 par hai. Aur array khud sorted nahi hai: 5 pushes ke baad ye [1 3 8 5 6] padhta hai.
