Kuch sawaal "kya x hai?" se aage jaate hain. "18:00 ya baad ki sabse sasti flight kaun si hai?" "Seat 40 ke sabse paas kaun si booked seat hai?" "₹500 aur ₹900 ke beech ke saare orders dikhao." Hash table koi kram nahi rakhta, to "agli badi key" ke liye use har key dekhni padti hai.

**Ordered** container apni keys hamesha sorted rakhta hai: C++ me `set`, `multiset` aur `map`, Java me `TreeSet` aur `TreeMap`. Insert, find aur erase O(log n) ke hain, aur tum ye bhi pooch sakte ho:

- sabse chhoti aur sabse badi key;
- x se ≥ pehli key, ya x se ≤ aakhri key;
- a aur b ke beech ki har key, kram me.

n = 2 · 10^5 ke liye log n lagbhag 18 hai. 900 se 1300 rating ke kai contest problems bas itne par aate hain: "ek sorted set rakho aur usse sahi sawaal poochho". Ye chapter dono languages ke calls, multiset, ranges, andar ki jhalak aur jaal sikhata hai.
