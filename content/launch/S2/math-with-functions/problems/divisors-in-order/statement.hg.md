Tumhe numbers `n` milte hain. **Har `n` ke liye, `n` ke saare divisors badhte order me ek line par print karo.** Number `d` divisor tab hai jab `d`, `n` ko bina remainder ke divide kare.

Ek function `printDivisors(n)` likho jo unhe **array me store kiye bina** print kare, do loops se:

- loop 1 `i` ko 1 se upar tab tak chalata hai jab tak `i * i <= n` aur har wo `i` print karta hai jo `n` ko divide kare;
- loop 2 `i` ko wapas 1 tak neeche laata hai aur har divisor `i` ka partner `n / i` print karta hai, par **square root ko chhod deta hai** (jab `i * i == n`, partner `i` khud hai, jo pehle hi print ho chuka).

Ek line ke numbers ke beech ek-ek space hota hai. `n = 1` ke liye line sirf `1` hai.
