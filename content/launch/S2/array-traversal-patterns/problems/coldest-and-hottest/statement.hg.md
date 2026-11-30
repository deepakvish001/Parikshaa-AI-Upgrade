Ishita Pune ke ek college lab me ek naye temperature sensor ki testing kar rahi hai. Sensor degrees nahi bhejta. Wo raw readings bhejta hai: -1000000000 se 1000000000 tak ke poore numbers, jahan badi reading ka matlab zyada garam. Ek test me usne `n` readings bheji.

Uske guide ko test ki range chahiye: **sabse thandi (sabse chhoti) reading kya thi, aur sabse garam (sabse badi) kya thi?**

Ek function `coldestAndHottest` likho jo array par **ek hi walk** me **dono** jawab dhoondhe:

- C++ me `coldestAndHottest(a, lo, hi)` ko `lo` aur `hi` reference parameters (`long long&`) ki tarah milte hain, aur ye jawab unme rakhta hai.
- Java aur JavaScript me `coldestAndHottest(a)` ek chhota array `{lo, hi}` lautata hai.
- Python me `coldest_and_hottest(a)` pair `(lo, hi)` lautata hai. C me `coldest_and_hottest` unhe do pointers ke zariye likhta hai.

Baaki program `lo` aur `hi` ek line me, beech me ek space ke saath, print karta hai. Hamesha kam se kam 1 reading hoti hai. Agar sirf 1 hai, to wahi sabse thandi bhi hai aur sabse garam bhi.
