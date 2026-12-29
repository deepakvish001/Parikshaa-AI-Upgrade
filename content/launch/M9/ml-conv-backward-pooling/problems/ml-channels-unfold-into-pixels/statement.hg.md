Pixel shuffle, jo extra channels ko extra pixels banata hai, aur uske ulte mein **bug dhoondho**.

`x` `(N, C · rh · rw, H, W)` hai, `y` `(N, C, H · rh, W · rw)`. Colour `c` ke `rh · rw` channels `x` mein **saath** hote hain; group ke andar row jagah `i` dheere ginti hai aur column jagah `j` tez:

$$y[n,\ c,\ h \cdot rh + i,\ w \cdot rw + j] = x[n,\ c \cdot rh \cdot rw + i \cdot rw + j,\ h,\ w]$$

jahan $0 \le i < rh$, $0 \le j < rw$. Wapsi mein wahi rule lagta hai (`y` ka gradient bhi `x` mein isi tarah lautta hai).

Starter mein `to_pixels(x, rh, rw)` hai jo `y` deta hai, aur `to_channels(y, rh, rw)` jo `x` deta hai. Ek colour par dono sahi hain, aur jaakar wapas aane par input milta hai, to ekmatra test pass hota hai. Kai colours par colours mil jaate hain.

**Dono functions theek karo** taaki rule follow ho. Inputs ko mat badalna.
