Ek airport par `n` parking stands ek line me hain, number `1` se `n`. Charter rush ke baad kuch stands bhare hain. Length `n` ki string `s` minute `0` par line dikhati hai: `s[i] = 1` matlab stand `i` bhara hai, `0` matlab khaali.

Phir `m` aircraft jaate hain, har minute ek: minute `t` par (`1` se `m`) stand `a_t` wala aircraft chala jaata hai aur stand khaali ho jaata hai. Koi aircraft aata nahi. Kuch bhare stands hamesha bhare reh sakte hain.

Ek wide jet ko `k` khaali stands **saath-saath** chahiye. `q` alag sawaal `(x, k)` hain: stand `x` par fuel point hai, isliye un `k` stands me stand `x` hona zaroori hai.

**Har sawaal ke liye wo pehla minute batao jab aise `k` stands maujood hon.** Agar shuru me hi hain to `0` print karo, aur kabhi nahi bante to `-1`.

Function `firstRoom(s, a, x, k)` likho (Python aur C me: `first_room`). Ye har sawaal ka ek minute, kram se, lautata hai.
