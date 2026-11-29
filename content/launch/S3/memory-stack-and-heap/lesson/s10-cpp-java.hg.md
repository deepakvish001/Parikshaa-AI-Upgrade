Idea dono bhashaon me same hai. Cheezein kahan rehti hain, wo same nahi.

| | C++ | Java |
|---|---|---|
| Local primitive (`int`, `long long` / `long`) | stack | stack |
| Local array | stack: bada ho to khatarnaak | mumkin nahi; `new` har array ko heap par rakhta hai |
| Objects | stack ya heap, tumhari marzi | hamesha heap, `new` se bane |
| 10^6 `int` | 4 MB | `int[]` me 4 MB |
| 10^6 boxed numbers | zaroorat nahi: `vector<int>` seedhi values rakhta hai | `Integer[]` ya `ArrayList<Integer>`: lagbhag 20 MB, `int[]` ka 4 se 5 guna |
| Heap memory free karna | `vector` khud free karta hai; `new` ko `delete` chahiye | garbage collector |
| Gehra recursion | stack size ke paar crash (Segmentation fault) | `StackOverflowError`; default thread stack chhota hai |

**C++:** local `int a[1000000]` stack par 4 MB rakhta hai. 1 MB stack par ye turant crash hota hai, aur usi lambai ka `long long` array, 8 MB, 8 MB stack ko bhi tod deta hai. Bade arrays global rakho ya `vector` lo. 2 size yaad rakho: 10^6 `int` ≈ 4 MB, 10^6 `long long` ≈ 8 MB.

**Java:** har array aur har object heap par hai, `new` se bana. Sirf primitive local variables (aur khud references) stack par hain, to bada array kabhi stack overflow nahi kar sakta. 10^6 ka `int[]` lagbhag 4 MB hai, par `Integer[]` ya `ArrayList<Integer>` lagbhag 4 se 5 guna zyada leta hai, kyunki har number apna alag object ban jaata hai. Default thread stack chhota hai, to gehra recursion C++ se jaldi fail hota hai; stage S5 dikhata hai ki use bade stack wale thread me kaise chalayein.

> **Note:** Java me `-Xmx` (heap size) aur `-Xss` (har thread ka stack size) 2 alag settings hain, theek waise hi jaise C++ me memory limit aur stack size 2 alag limits hain.
