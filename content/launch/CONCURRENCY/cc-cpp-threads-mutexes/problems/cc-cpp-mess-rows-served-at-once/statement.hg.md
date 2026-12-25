Ek school mess mein students ki `k` rows hain. Har row ka apna server hai, aur saare servers ko **ek hi samay par** kaam karna hai.

**Function `void serveAll(int k, const function<void(int)>& serve)` likho.** Wo `serve(0)`, `serve(1)`, …, `serve(k - 1)` chalata hai, har ek apne naye `std::thread` mein. Saare `k` threads ek saath chal rahe hone chahiye, aur `serveAll` tabhi return kare jab sab khatam ho chuke hon.

Function ke aas paas ka program likha hua hai. `serve(i)` row `i` ki rotis jodta hai. Wo doosri rows ke start hone ka thoda wait bhi karta hai, isliye der se start hone wala server pakda jaata hai. `serveAll` ke return ke baad program har row ka total, kitne naye threads lage, kitni rows poori huin, aur kya saari rows ek saath serve ho rahi thi, ye print karta hai.
