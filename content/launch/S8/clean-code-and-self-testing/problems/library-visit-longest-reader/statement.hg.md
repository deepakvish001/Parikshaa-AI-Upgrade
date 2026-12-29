Entry aur exit ke log se wo member dhoondho jisne kul sabse zyada minute andar bitaye.

Lines time ke order me hain. `I t id` matlab member `id` minute `t` par andar aaya, aur `O t id` matlab member `id` minute `t` par bahar gaya. Library minute `close` par band hoti hai.

Ye galtiyan ignore karni hain:

- aise member ki `I` line jo pehle se andar hai,
- aise member ki `O` line jo andar hai hi nahi.

Jo member band hone tak andar hai, uska time `close` tak gina jaata hai.

**Sabse zyada total minute wale member ka id aur wo total return karo.** Barabari me chhota id jeetta hai. Agar kisi ke paas 0 se zyada minute nahi, to jawab `0 0` hai.

Function `longestReader(kinds, times, ids, close)` likho (Python aur C me: `longest_reader`) jo id aur total lautaye.
