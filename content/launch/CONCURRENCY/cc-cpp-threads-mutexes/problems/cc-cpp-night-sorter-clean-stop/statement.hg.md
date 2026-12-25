Railway station ke mail room mein `k` sorters raat ko kaam karte hain. Letters ek queue mein daale jaate hain, aur jo sorter free ho wo agla letter uthata hai. Subah room band karna hai, **ek bhi letter khoye bina**.

**Class `Sorter` likho.**
- `Sorter(int k, std::function<void(int)> handle)` `k` worker threads shuru karta hai. Worker queue se letter lekar `handle(letter)` call karta hai.
- `bool post(int letter)` letter ko queue mein daalta hai aur `true` return karta hai. `shutdown` ke baad wo `false` return karta hai aur letter chhod deta hai.
- `void shutdown()` workers ko queue ka har letter khatam karne deta hai, aur tabhi return karta hai jab saare workers ruk chuke hon. Doosri baar call karne se kuch nahi hota.
- Destructor `shutdown` call karta hai.

`handle` slow ho sakta hai, isliye `k` sorters ek saath kaam kar paane chahiye. Program har raat ke liye print karta hai: `shutdown` lautne tak handle hue letters, unka sum, ek saath sabse zyada kitne letters handle hue, aur late `post` ne kya return kiya. Room kabhi band na ho to wo `STUCK` print karta hai.
