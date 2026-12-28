Ek cricket stadium mein bada LED board hai. Ek network bahut se channels wali chhoti picture banata hai, aur aakhri step, jisme koi weight nahi hai, extra channels ko extra pixels bana deta hai: `rh` guna rows aur `rw` guna columns.

Chhoti picture `x` ka shape `(N, C · rh · rw, H, W)` hai: pictures, channels, rows, columns. Badi picture `y` ka shape `(N, C, H · rh, W · rw)` hai. Rang `c` ke `rh · rw` channels `x` mein **ek saath** khade hain. Is group ke andar row ki taraf ki jagah `i` dheere ginti hai aur column ki taraf ki jagah `j` tezi se:

$$y[n,\ c,\ h \cdot rh + i,\ w \cdot rw + j] = x[n,\ c \cdot rh \cdot rw + i \cdot rw + j,\ h,\ w]$$

jahan $0 \le i < rh$ aur $0 \le j < rw$. Wapasi ka raasta, `y` se `x`, isi rule se chalta hai. `y` ka gradient bhi `x` tak aise hi lautta hai.

**Bug dhoondo.** Starter mein do functions hain, `to_pixels(x, rh, rw)`, jo `y` return karta hai, aur `to_channels(y, rh, rw)`, jo `x` return karta hai. Ek rang ho to dono sahi numbers dete hain. Pixels tak jaakar wapas aane par hamesha wahi picture milti hai jo andar gayi thi, isliye team ka akela test pass ho jaata hai. Par stadium ke rangeen board par rang ulajh jaate hain. **Dono functions theek karo** taaki wo upar wale rule par chalein. Inputs ko mat badalna.

Functions ke aas paas ka program cases padhta hai aur result print karta hai.
