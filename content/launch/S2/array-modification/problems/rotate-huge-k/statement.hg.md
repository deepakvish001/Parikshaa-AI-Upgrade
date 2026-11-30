Ujjain ke Simhastha mele me `t` giant wheels hain. Har wheel me `n` cabins hain, aur har cabin par ek number likha hai. Ground staff cabin numbers ko ek line me likhta hai, boarding gate wale cabin se shuru karke aur wheel ke chaaron taraf chalte hue.

Har wheel me ek step counter hai. Ek step wheel ko ek cabin ghumaata hai. Jo wheel **left** (`L`) ghoomta hai wo har cabin ko line ki shuruaat ki taraf ek jagah le jaata hai, aur pehla cabin aakhir me chala jaata hai. Jo wheel **right** (`R`) ghoomta hai wo har cabin ko line ke aakhir ki taraf ek jagah le jaata hai, aur aakhri cabin aage aa jaata hai. Counters saalon se chal rahe hain, isliye counter `k` `10^18` jitna bada ho sakta hai.

**Har wheel ke liye, uski disha me `k` steps ke baad cabin numbers ki line print karo.**

Ek-ek step ghumaana bahut zyada dheema hai. Dhyaan do ki `n` steps ke baad wheel wahin aa jaata hai jahan se shuru hua tha, isliye sirf `k % n` steps maayne rakhte hain.

Function `rotateHuge(a, k, d)` likho. Ise cabin numbers ka array `a`, counter `k` aur disha `d` (`'L'` ya `'R'`) milti hai, aur ye `a` ko **in place**, `O(n)` time me, badalta hai. Ye kuch return nahi karta. Baaki program input padhta hai, har wheel ke liye tumhara function bulata hai, aur call ke baad `a` ko ek line me, single spaces ke saath, print karta hai.

`k` 0 ho sakta hai; tab line nahi badalti. C++ aur Java me `k` ke liye 64-bit type chahiye.
