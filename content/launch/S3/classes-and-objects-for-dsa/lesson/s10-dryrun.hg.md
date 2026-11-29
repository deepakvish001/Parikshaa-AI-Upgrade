Chapter ki shuruaat wala bug, kadam-kadam. Program a = (1, 2), ek **copy** c aur ek **alias** r banata hai, c aur r badalta hai, aur har baar a print karta hai.

| | C++ | Java |
|---|---|---|
| Copy | `Point c = a;` | `Point c = new Point(a.x, a.y);` |
| Alias (wahi object) | `Point& r = a;` | `Point r = a;` |

Java wali row phir padho: jo line copy jaisi dikhti hai, `Point r = a;`, wahi alias hai. Java kabhi object copy nahi karta jab tak tum naya na banao.

c badalne se a par asar nahi, kyunki c ke apne fields hain. r badalne se a badalta hai, kyunki wo 1 object ke 2 naam hain. Aakhir me: a = (99, 2), c = (50, 2).
