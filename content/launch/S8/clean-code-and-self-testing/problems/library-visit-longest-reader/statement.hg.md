Ek town library ke gate par register hai. Uski lines time ke kram me hain. `I t id` matlab member `id` minute `t` par andar aaya, aur `O t id` matlab member `id` minute `t` par bahar gaya. Library minute `close` par band hoti hai.

Register me galtiyan hain, aur unhe ignore karna hai:

- aise member ki `I` line jo pehle se andar hai,
- aise member ki `O` line jo andar hai hi nahi.

Jo member band hone ke time tak andar hai, uska time `close` tak gina jaata hai.

**Wo member batao jisne kul sabse zyada minute andar bitaye, aur wo total.** Barabari me chhota id jeetta hai. Agar kisi ke paas 0 se zyada minute nahi, to jawab `0 0` hai.

Function `longestReader(kinds, times, ids, close)` likho (Python aur C me: `longest_reader`) jo id aur total lautaye.
