Chalta hua program apna data usi RAM ke kuch hisson me rakhta hai. Inme se 2 sabse zaroori hain.

**Stack** abhi chal rahe functions ka data rakhta hai: parameters, local variables, aur wapas kahan jaana hai. Ye chhota (zyada judges par 1 MB se 8 MB), tez aur automatic hai: function shuru hote hi jagah li jaati hai aur return par wapas de di jaati hai.

**Heap** wo data rakhta hai jo tum run time par maangte ho: `vector` ke elements, `new` se bani koi bhi cheez, aur Java me har array aur object. Ye memory limit tak badh sakta hai aur free hone tak rehta hai: C++ me `delete` ya khud `vector` se, Java me garbage collector se.

| Tum kya likhte ho | C++ | Java |
|---|---|---|
| Local `int x` ya `long s`, parameters | stack | stack |
| Local array `int a[100]` | stack (poora array) | mumkin nahi: arrays ko `new` chahiye |
| `vector<int> v(n)` / `new int[n]` | chhota header stack par, elements heap par | reference stack par, array heap par |
| `new` se bana object | heap | heap |
| Global array (C++) / `static` array (Java) | ek fixed data area, stack nahi | heap |

> **Note:** Ye "stack" tumhare program ka call stack hai, library ka `stack` container nahi.
