**Class `Merger` likho** jisse do threads do sorted arrays ke codes ek sorted order mein bolein. Pehla thread `void first(int[] a, IntConsumer out)` chalata hai, doosra `void second(int[] b, IntConsumer out)`, dono `throws InterruptedException`. `a` aur `b` sorted hain, ghatte nahi.

Har sorter sirf **apne** codes ke liye `out.accept(code)` call kare, aur saari calls milke non-decreasing order mein hon. Jab dono ke upar same code ho, to **pehla sorter** apni saari copies doosre se pehle bole. Dono methods return hone chahiye.

Class ke aas paas ka program likha hua hai. Wo dono threads ko do baar chalata hai: ek baar pehla sorter akela shuru hota hai, ek baar doosra.
