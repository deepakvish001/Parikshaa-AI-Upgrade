Lagbhag har loop me do tarah ke variables aate hain:

- **Counter** ginta hai ki kuch kitni baar hua. 0 se shuru hota hai aur 1 badhta hai: `bought++`.
- **Accumulator** total ikattha karta hai. "Khaali" value se shuru hota hai, jod ke liye 0 (guna ke liye 1), aur har naya tukda jodta hai: `sum += i`.

**Udaharan 2** 1 + 2 + … + n jodta hai. n = 100 ke liye jod 5050 hai. `long long` / `long` use karo: n = 10^6 ke liye jod lagbhag 5·10^11 hai.

**Udaharan 3** aisa loop hai jo tay ginti ke baad nahi, condition par rukta hai: `money` rupaye wala student `price` ke samose tab tak khareedta hai jab tak agla bahut mehnga na ho. `100 30` ke liye: kharida, 70 bache; kharida, 40 bache; kharida, 10 bache; 10 < 30, ruko. Ye `3 10` chhaapta hai. Rounds ki ginti pehle se pata nahi, aur yahi wo jagah hai jahan `while` sabse sahi baithta hai. (Yahan `money / price` tez wahi jawab deta hai; loop shakal seekhne ke liye hai.)
