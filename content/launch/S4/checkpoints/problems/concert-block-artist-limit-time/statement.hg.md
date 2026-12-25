Ek radio station ke paas `n` gaanon ki playlist hai jiska kram tay hai. Gaana `i` artist `a[i]` ka hai aur `d[i]` seconds chalta hai.

Shaam ka show ek **block** bajata hai: playlist me ek doosre ke saath wale gaane. Block tabhi allowed hai jab dono niyam sahi hon:

- block me kisi bhi artist ke `c` se zyada gaane nahi hain;
- block ki total length zyada se zyada `limit` seconds hai.

**Allowed block me sabse zyada kitne gaane ho sakte hain, wo nikaalo.** Agar ek bhi gaana akela allowed nahi hai, to jawab `0` hai.

Function `longestBlock(n, c, limit, a, d)` likho (Python aur C me: `longest_block`) jo ye number lautaye.
