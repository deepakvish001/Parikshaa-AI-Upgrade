Chalta hua program apna data usi RAM ke kuch hisson me rakhta hai. Inme se 2 sabse zaroori hain.

**Stack** un functions ka data rakhta hai jo abhi chal rahe hain: unke parameters, unke local variables, aur wapas kahan jaana hai. Ye chhota hota hai (zyada judges par 1 MB se 8 MB), bahut tez, aur poori tarah automatic. Function shuru hote hi jagah li jaati hai aur return karte hi wapas de di jaati hai. Tumhe khud kabhi free nahi karna padta.

**Heap** wo data rakhta hai jo tum run time par maangte ho: `vector` ke elements, `new` se bani koi bhi cheez, aur Java me har array aur har object. Ye memory limit tak badh sakta hai. Ye tab tak rehta hai jab tak free na ho: C++ me `delete` se ya `vector` ke khud khatam hone par, Java me garbage collector se.

| Tum kya likhte ho | C++ | Java |
|---|---|---|
| Local `int x` ya `long s` | stack | stack |
| Function parameters aur return address | stack | stack |
| Local array `int a[100]` | stack (poora array) | mumkin nahi: arrays `new` se bante hain |
| `vector<int> v(n)` / `new int[n]` | stack par chhota header, elements heap par | reference stack par, array heap par |
| `new` se bana object | heap | heap |
| Global array `int a[N]` (C++) / `static` array (Java) | ek fixed data area, stack nahi | reference static field hai, array heap par |

> **Note:** Yahan "stack" tumhare program ka call stack hai, library ka `stack` container nahi. Dono ka mizaaj milta hai (dono last in, first out hain), par ye alag cheezein hain.
