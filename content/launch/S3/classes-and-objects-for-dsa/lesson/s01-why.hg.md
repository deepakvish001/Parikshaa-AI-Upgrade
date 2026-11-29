Zyaadatar DSA problems cheezon ke baare me hoti hain, akele numbers ke baare me nahi. Graph me edges hote hain, har ek ke 2 sire aur ek weight. Geometry problem me x aur y wale points hote hain. Linked list nodes se bani hai, har node ek value aur agle node ka link rakhta hai.

Edges ko parallel arrays `u[i]`, `v[i]` aur `w[i]` me rakh sakte ho. Phir weight se sort karo, to saare 3 arrays saath hilne chahiye, aur 1 galti data mila deti hai.

**Class** (ya **struct**) se tum apna type banate ho. `Edge` me `u`, `v` aur `w` hain, `vector<Edge>` ya `ArrayList<Edge>` poore edges rakhta hai, aur 1 call unhe sort kar deti hai.

Ye chapter sirf utna sikhata hai jitna DSA ko chahiye: constructors, methods, `static`, private data, Node, Edge aur Point, aur apne type ko `sort`, `set` aur `TreeSet` ke liye comparable kaise banayein. Isme wo bug bhi hai jo lagbhag sabko ek baar pakadta hai: C++ me `b = a` object copy karta hai, Java me sirf reference.
