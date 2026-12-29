**Function `void serveAll(int k, const function<void(int)>& serve)` likho.** Wo `serve(0)`, `serve(1)`, …, `serve(k - 1)` chalata hai, har ek apne naye `std::thread` mein.

- Saare `k` threads ek saath chal rahe hone chahiye.
- `serveAll` tabhi return kare jab sab khatam ho chuke hon.

Bahar ka program likha hua hai. `serve(i)` row `i` ki rotis jodta hai. Wo doosri rows ke start ka thoda wait bhi karta hai, isliye der se start pakda jaata hai. `serveAll` ke return ke baad program har row ka total, kitne naye threads lage, kitni rows poori huin, aur kya saari rows ek saath serve huin, print karta hai.
