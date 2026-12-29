Ek convolution layer ka output size aur seekhe numbers ki ginti nikaalo, ya batao ki wo mumkin nahi.

Layer $H \times W$ size ke `c_in` channels padhti hai aur `c_out` likhti hai, $k_h \times k_w$ kernel ke saath. Har setting (rows, columns) mein di hai:

- **pad** $p$: **dono** taraf judi khaali rows ya columns;
- **stride** $s$: kernel ek baar mein kitna chalta hai;
- **dilation** $d$: padosi weights $d$ door hote hain, to $k$ weights $d(k - 1) + 1$ jagah tak pahunchte hain.

Kernel pehli padded row aur column se shuru hota hai aur andar rehta hai. Bachi rows use nahi hoti.

Channels `groups` barabar groups mein bante hain. Output channel sirf apne group ke input channels padhta hai, har ek ke liye apne $k_h \times k_w$ weights. `bias` 1 ho to har output channel ka ek extra number bhi hai.

**`layer_sheet(c_in, c_out, size, kernel, stride, pad, dilation, groups, bias)` likho.** `size`, `kernel`, `stride`, `pad`, `dilation` pairs hain. `(out_h, out_w, params)` return karo, ya `None` jab `groups` `c_in` aur `c_out` dono ko divide na kare, ya kernel kisi direction mein ek baar bhi fit na ho.
