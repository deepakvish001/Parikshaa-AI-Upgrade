**Task: floor aur ceil wala multiset.** q queries padho (1 ≤ q ≤ 2 · 10^5): "add x", "del x" (1 copy), "ceil x" (x se ≥ sabse chhoti value) ya "floor x" (x se ≤ sabse badi value), |x| ≤ 10^9 ke saath. Jawab na ho to NONE print karo. add 5, add 5, add 9, ceil 6, del 5, floor 5, del 5, floor 5, ceil 10 ke liye output 9, 5, NONE, NONE hai.

C++ me `multiset<long long>` aur Java me counts ka `TreeMap<Long, Integer>` use karo: har query O(log q). Starter har query padhta hai aur NONE print karta hai; sirf container gayab hai.

Jaal: C++ me `x` nahi, `find(x)` erase karo, aur sirf tab jab wo `end()` na ho. Java me count 0 hote hi key hata do, aur `floorKey` ya `ceilingKey` ko `null` ke liye test karo.
