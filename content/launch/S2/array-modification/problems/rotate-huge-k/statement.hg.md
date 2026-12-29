`t` wheels me har ek ki `n` cabin numbers ki line hai. **Har line ko uski direction me `k` steps ke baad print karo.**

Ek step line ko ek jagah ghumata hai. **Left** (`L`) me har number ek jagah shuruaat ki taraf jaata hai, aur pehla end par. **Right** (`R`) me har number ek jagah end ki taraf, aur aakhri aage aata hai. `k` `10^18` tak ho sakta hai.

Ek-ek step ghumana bahut slow hai. `n` steps ke baad line wahi ho jaati hai, to sirf `k % n` steps matter karte hain.

Function `rotateHuge(a, k, d)` likho. Ise array `a`, counter `k` aur direction `d` (`'L'` ya `'R'`) milti hai, aur ye `a` ko **in place**, `O(n)` time me badalta hai. Kuch return nahi karta. Aas-paas ka program call ke baad `a` ek line me single spaces ke saath print karta hai.

`k` 0 ho sakta hai; tab line nahi badalti. C++ aur Java me `k` ke liye 64-bit type chahiye.
