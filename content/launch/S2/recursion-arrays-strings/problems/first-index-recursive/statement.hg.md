Tumhe `n` roll numbers ka array milta hai, left me index `0`, aur kuch numbers repeat hote hain. Phir kai queries aati hain. **Har `x` ke liye left se pehle box ka index print karo jisme number `x` hai.** Kisi box me `x` na ho to `-1` print karo.

Search ke liye ek recursive function likho, koi loop nahi:

- `firstIndex(a, i, x)` pehla index `j ≥ i` lautata hai jahan `a[j] = x`, ya `-1` agar aisa koi nahi.
- Array ko reference se bhejo (C++ me `const vector<long long>&`, Java me array khud) aur sirf index `i` aage badhao. Baaki array ki copy kabhi mat banao.
- Har `x` ki search `firstIndex(a, 0, x)` se shuru hoti hai.

Array me zyada se zyada 5000 values hain, to recursion zyada se zyada 5001 calls gehri jaati hai.
