School canteen me tiffin boxes counter par ek line me khade hain, aur har box par ek roll number likha hai. Line me `n` boxes hain, baayein se index `0` se gine jaate hain. Kuch roll numbers ek se zyada baar aate hain (is school me bhai-behen ek hi number share karte hain).

Students ek-ek karke aate hain, aur har ek ek roll number `x` maangta hai. **Har `x` ke liye baayein se pehle us box ka index print karo jis par number `x` hai.** Agar kisi box par `x` nahi hai, to `-1` print karo.

Search ke liye ek recursive function likho, koi loop nahi:

- `firstIndex(a, i, x)` pehla index `j ≥ i` lautata hai jahan `a[j] = x`, ya `-1` agar aisa koi nahi.
- Array ko reference se bhejo (C++ me `const vector<long long>&`, Java me array khud) aur sirf index `i` aage badhao. Baaki array ki copy kabhi mat banao.
- Har `x` ki search `firstIndex(a, 0, x)` se shuru hoti hai.

Array me zyada se zyada 5000 values hain, to recursion zyada se zyada 5001 calls gehri jaati hai.
