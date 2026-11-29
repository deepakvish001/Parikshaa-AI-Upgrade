Zyaadatar DSA problems cheezon ke baare me hoti hain, akele numbers ke baare me nahi. Graph me edges hote hain, aur har edge ke 2 sire aur ek weight hota hai. Geometry problem me points hote hain, har ek ka x aur y. Linked list nodes se bani hoti hai, aur har node ek value aur agle node ka link rakhta hai.

Inhe parallel arrays me rakh sakte ho: edge i ke liye `u[i]`, `v[i]` aur `w[i]`. Ye tab tak chalta hai jab tak edges ko weight se sort na karna pade. Tab saare 3 arrays saath me hilne chahiye, aur 1 galti ek edge ka sira dusre edge ke weight se mila deti hai.

**Class** (ya **struct**) se tum apna type bana sakte ho. `Edge` ke andar `u`, `v` aur `w` hain. Phir `vector<Edge>` ya `ArrayList<Edge>` poore edges rakhta hai, aur 1 call unhe sort kar deti hai.

Ye chapter classes ka sirf utna hissa sikhata hai jitna DSA ko chahiye: constructors, methods, `static`, private data, Node, Edge aur Point jaise chhote types, aur apne type ko tulna karna kaise sikhayein, taaki `sort`, `set` aur `TreeSet` uske saath chalein. Isme wo bug bhi hai jo lagbhag sabko ek baar pakadta hai. C++ me `b = a` object ki copy banata hai. Java me ye sirf reference copy karta hai, aur ab dono naam ek hi object ki taraf ishaara karte hain.
