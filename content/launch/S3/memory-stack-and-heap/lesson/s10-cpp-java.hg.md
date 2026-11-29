| | C++ | Java |
|---|---|---|
| Local primitive | stack | stack |
| Local array | stack: bada ho to khatarnaak | mumkin nahi; har array heap par |
| Objects | stack ya heap, tumhari marzi | hamesha heap, `new` se |
| 10^6 numbers | `vector<int>`: lagbhag 3.8 MB | `int[]`: lagbhag 3.8 MB; `Integer[]`: lagbhag 19 MB |
| Free karna | `vector` khud karta hai; `new` ko `delete` chahiye | garbage collector |
| Bahut gehra recursion | Segmentation fault | `StackOverflowError`, aur default thread stack chhota hai |

**C++:** local `int a[1000000]` stack par lagbhag 4 MB rakhta hai. Ye 1 MB stack ko crash karta hai, aur `long long` wala, lagbhag 8 MB, 8 MB stack me lagbhag kuch nahi chhodta. Bade arrays global rakho ya `vector` lo. 10^6 `int` ≈ 4 MB, 10^6 `long long` ≈ 8 MB.

**Java:** har array aur object heap par hai, `new` se bana; sirf primitive locals aur references stack par hain. To bada array kabhi stack overflow nahi karta. 10^6 ka `int[]` lagbhag 3.8 MB hai, par `Integer[]` lagbhag 4 se 5 guna zyada leta hai, kyunki har number apna object hai. Default thread stack chhota hai, to gehra recursion C++ se jaldi fail hota hai; stage S5 ilaaj dikhata hai.

> **Note:** Java me `-Xmx` (heap) aur `-Xss` (har thread ka stack) 2 alag settings hain, jaise C++ me memory limit aur stack size 2 alag limits hain.
