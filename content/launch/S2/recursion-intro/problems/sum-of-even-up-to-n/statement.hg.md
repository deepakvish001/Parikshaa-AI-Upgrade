Tumhe `n` ki `t` values milti hain. **Har ek ke liye `2 + 4 + 6 + ...` print karo, yaani 2 se `n` tak ke saare even numbers ka jod.** Har `n` ek lane ka aakhri house number hai jisme houses `1` se `n` tak hain, aur sirf even houses apne number jitne diye jalate hain (house 2, 2 diye; house 4, 4 diye).

Ise ek recursive function `evenSum(n)` se likho (Python aur C me: `even_sum(n)`):

- agar `n` 2 se chhota hai, to koi even number nahi, isliye jawab `0` hai;
- agar `n` odd hai, wo kuch nahi jalaata, isliye jawab wahi hai jo `n − 1` ka;
- agar `n` even hai, jawab `n + evenSum(n − 2)` hai.

Agar `n = 1` ho, to lane me koi even ghar nahi aur jawab `0` hai.
