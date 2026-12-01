Dono libraries ordered set ko **binary search tree** (BST) me rakhti hain. Har node 1 key rakhta hai; left subtree ki keys chhoti, right subtree ki badi. x dhoondhne ke liye root se shuru karke left ya right jao, to cost tree ki height hai.

Saada BST bahut bigad sakta hai: 1, 2, 3 aur aise hi n tak insert karo, to tree height n ki chain ban jaata hai.

Isliye GCC ke `std::set` aur `std::map` aur Java ke `TreeSet` aur `TreeMap` sab ek balanced BST use karte hain, **red-black tree**. Har node red ya black hai, 2 niyamon ke saath: red node ka koi red child nahi, aur kisi node se neeche kisi khaali jagah tak ka har raasta utne hi black nodes se guzarta hai. Dono milkar height ko zyada se zyada 2 · log2(n + 1) rakhte hain, n = 10^6 ke liye lagbhag 40. Har badlaav ke baad rotations naam ki chhoti local marammat niyam wapas laati hai; trees stage inhe sikhata hai.

Ye jhalak kya samjhaati hai:

- **Hamesha O(log n)**, average nahi; koi bana hua test ise dheema nahi kar sakta.
- **Agli key sasti hai:** right subtree ka sabse left node, ya koi ancestor.
- **Memory:** har node key, 3 pointers aur ek rang rakhta hai, C++ me ek `int` ke liye lagbhag 40 bytes. Bikhre nodes ise sorted `vector` se kuch guna dheema bhi banaate hain.
