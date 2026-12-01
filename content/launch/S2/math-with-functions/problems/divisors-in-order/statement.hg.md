Indore me Ravi ki mithai ki dukaan ek shaadi ke order ke liye `n` laddoo pack karti hai. Laddoo dabbon me jaate hain, har dabbe me **barabar** laddoo hote hain, aur **koi laddoo bahar nahi bachta**. Ek dabba `d` laddoo tabhi rakh sakta hai jab `d` `n` ko divide kare.

Ravi customer ko dikhane ke liye har mumkin dabbe ke size ki list chahta hai, **sabse chhote se sabse bade tak**.

**Har `n` ke liye `n` ke saare divisors badhte kram me, ek line me print karo.**

Ek function `printDivisors(n)` likho jo unhe **array me store kiye bina** print kare, do loops se:

- loop 1 `i` ko 1 se upar tab tak chalata hai jab tak `i * i <= n` aur har wo `i` print karta hai jo `n` ko divide kare;
- loop 2 `i` ko wapas 1 tak neeche laata hai aur har divisor `i` ka partner `n / i` print karta hai, par **square root ko chhod deta hai** (jab `i * i == n`, partner `i` khud hai, jo pehle hi print ho chuka).

Ek line ke numbers ke beech ek-ek space hota hai. `n = 1` ke liye line sirf `1` hai.
