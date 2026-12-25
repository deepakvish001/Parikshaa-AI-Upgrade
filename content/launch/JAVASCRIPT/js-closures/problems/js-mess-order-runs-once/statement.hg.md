Ek mess mein `n` counters hain. Har counter ka apna billing function hai. Besabar students bill button kai baar dabaate hain, par har counter ko sirf ek baar bill banana hai.

**Function `once(fn)` likho.** Ye ek naya function return karta hai.

- Pehli call `fn` ko saare mile arguments ke saath chalati hai aur `fn` ka result return karti hai.
- Baad ki koi call `fn` nahi chalati. Wo pehli call wala hi result return karti hai, arguments kuch bhi hon.

Har wrapped function baaki sab se alag hai. `fn` ka result koi bhi number ho sakta hai, `0` bhi.

Function ke aas paas ka program likha hua hai. Counter `i` ka ek fixed charge `c` hai, aur uska function `plates * price - c` return karta hai. Program ye bhi ginta hai ki billing functions sach mein kitni baar chale.
