Do sorters ke paas pin code wali chitthiyon ke dher hain, sabse chhota upar. Har sorter ek thread hai aur sirf apna dher dekhta hai. Unhe saare codes ek hi sorted order mein bolne hain.

**Class `Merger` likho** do methods ke saath. Pehle sorter ka thread `void first(int[] a, IntConsumer out)` chalata hai, doosre ka `void second(int[] b, IntConsumer out)`, dono `throws InterruptedException`. `a` aur `b` sorted hain, ghatte nahi.

Har sorter sirf **apne** codes ke liye `out.accept(code)` call kare, aur saari calls milke non-decreasing order mein hon. Jab dono ke upar same code ho, to **pehla sorter** apni saari copies doosre se pehle bole. Dono methods return hone chahiye.

Class ke aas paas ka program likha hua hai. Wo dono threads ko do baar chalata hai: ek baar pehla sorter akela shuru hota hai, ek baar doosra.
