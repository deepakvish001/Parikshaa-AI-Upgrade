Anu ki colony me har lane ke ghar `1` se `n` tak numbered hain. Diwali ki raat sirf **even number** wale ghar diye jalaate hain, aur har ek apne ghar number jitne diye jalaata hai: ghar 2 me 2 diye, ghar 4 me 4 diye, aur aise hi aage.

Tumhe `t` lanes milti hain. Har lane ke liye uska aakhri ghar number `n` milta hai. **Us lane me kitne diye jalte hain? `2 + 4 + 6 + ...` print karo, 2 se `n` tak har even number jod kar.**

Ise ek recursive function `evenSum(n)` se likho (Python aur C me: `even_sum(n)`):

- agar `n` 2 se chhota hai, to koi even number nahi, isliye jawab `0` hai;
- agar `n` odd hai, wo kuch nahi jalaata, isliye jawab wahi hai jo `n − 1` ka;
- agar `n` even hai, jawab `n + evenSum(n − 2)` hai.

Agar `n = 1` ho, to lane me koi even ghar nahi aur jawab `0` hai.
