**Class `Sorter` likho**: `k` worker threads ek queue se letters lete hain.

- `Sorter(int k, std::function<void(int)> handle)` `k` worker threads shuru karta hai. Worker queue se letter lekar `handle(letter)` call karta hai.
- `bool post(int letter)` letter queue mein daalta hai aur `true` deta hai. `shutdown` ke baad wo `false` deta hai aur letter chhod deta hai.
- `void shutdown()` workers ko queue ka har letter khatam karne deta hai, aur tabhi return karta hai jab saare workers ruk chuke hon. Doosri call se kuch nahi hota.
- Destructor `shutdown` call karta hai.

`handle` slow ho sakta hai, isliye `k` sorters ek saath kaam kar sakein. Har raat ke liye program print karta hai: `shutdown` lautne tak handle hue letters, unka sum, ek saath sabse zyada kitne, aur late `post` ne kya diya. Room kabhi band na ho to `STUCK`.
