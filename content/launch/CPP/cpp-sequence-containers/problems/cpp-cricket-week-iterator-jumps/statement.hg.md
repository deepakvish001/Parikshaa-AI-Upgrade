Match runs ke ek hisse par `jumpReport(first, last, k)` likho. `first` aur `last` hisse ke iterators hain (`last` ant ke theek baad; hissa kabhi khaali nahi). `std::array<long long, 3>` lautaao:

1. hisse ke 1st match aur uske baad har `k`-th match ke runs ka sum (places `0, k, 2k, ...`, jab tak andar hon);
2. aakhri jode gaye match ke **baad** hisse mein kitne matches bache;
3. hisse ke ant se gin kar `k`-th match ke runs (`k = 1` aakhri match), ya hissa `k` se chhota ho to `-1`.

`k` scorebook se bahut bada ho sakta hai. Program `n` matches padhta hai aur har hisse `l` se `r` ke teen numbers print karta hai.
