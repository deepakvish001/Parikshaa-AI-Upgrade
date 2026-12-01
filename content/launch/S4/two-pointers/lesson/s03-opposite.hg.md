2 indexes rakho: sorted array ki shuruaat par `l` aur aakhir par `r`. Phir jab tak `l < r` ho, dohraao:

```text
l = 0, r = n-1
while l < r:
    sum = a[l] + a[r]
    if sum == target: return (l, r)
    if sum < target: l = l + 1      # a[l] is too small for every partner
    else:            r = r - 1      # a[r] is too big for every partner
return "no pair"
```

3 cases hain:

- **Barabar:** pair mil gaya.
- **Bahut chhota:** sirf bada left value madad kar sakta hai, to `l` ko right le jaao.
- **Bahut bada:** sirf chhota right value madad kar sakta hai, to `r` ko left le jaao.

Har kadam 1 pointer ko 1 jagah badhata hai. Gap `r - l` n - 1 se shuru hota hai aur har baar 1 ghatta hai. To zyada se zyada n - 1 kadam: O(n) time aur O(1) extra memory.

**Hal kiya udaharan 1** Kabir ki 10 books par dono tareeke chalata hai. 515 ke liye two pointers 9 checks me 240 + 275 dhoondh leta hai, jabki brute force ko 31 lagte hain. 505 ke liye koi pair nahi: two pointers 9 checks ke baad haar maanta hai, brute force 45 ke baad.

Agar input sorted na ho to? Pehle sort karo, kul O(n log n) ke liye. Par sorting elements ki jagah badal deti hai. Agar sawaal **asli positions** maangta hai, to (value, index) ke pairs sort karo, sirf values nahi.

> **Note:** Loop ki shart `l < r` hai, `l <= r` nahi. `l == r` par tum ek book ko khud se jod doge.
