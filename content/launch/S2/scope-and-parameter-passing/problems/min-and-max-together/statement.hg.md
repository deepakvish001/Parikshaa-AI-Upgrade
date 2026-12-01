Kavya Pushkar mele ke khaane ke stalls ka hisaab rakhti hai. Har stall ke liye usne har din ka munafa rupees me likha hai. Bure din stall ko nuksaan hota hai, isliye munafa **zero ya negative** bhi ho sakta hai.

Har stall ke liye use do numbers chahiye: **sabse bura din** aur **sabse achha din**.

Tumhe `t` stalls milte hain. **Har stall ke liye uska sabse kam munafa aur sabse zyada munafa print karo.**

Ek aisa function likho jo **dono jawab ek saath** wapas de:

- C++ me `void minMax(const vector<int>& a, int& lo, int& hi)` `a` ko padhta hai aur jawab caller ke `lo` aur `hi` me likhta hai;
- Java me `static int[] minMax(int[] a)` ek chhota array `{lo, hi}` lautata hai;
- Python me `min_max(a)` jodi `lo, hi` lautata hai, aur JavaScript me `minMax(a)` `[lo, hi]` lautata hai; C me `min_max` pointers `lo` aur `hi` ke through likhta hai.

Function ko `a` nahi badalna chahiye. Har stall ka kam se kam 1 din hota hai. Agar stall ka ek hi din ho, ya saare din barabar hon, to dono jawab ek hi number hain.
