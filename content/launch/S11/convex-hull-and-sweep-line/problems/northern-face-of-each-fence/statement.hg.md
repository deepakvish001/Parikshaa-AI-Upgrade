Ek survey map par `n` seedhi fences hain. Fence `i` boundary posts `(x1[i], y1[i])` aur `(x2[i], y2[i])` ko jodti hai, aur `x1[i] < x2[i]` hai. Koi do fences na cross karti hain, na chhooti hain.

North wo disha hai jidhar `y` badhta hai. Chief surveyor bahut door north se seedha south ki taraf dekhta hai. Fence ka koi point **dikhta** hai agar usi `x` par us se north me koi aur fence nahi hai.

**Har fence ke liye uske dikhne wale hisson ki total east-west length batao**, yaani un `x` ranges ki total length jahan wo sabse north wali fence hai.

Function `seenLengths(x1, y1, x2, y2)` likho (Python aur C me: `seen_lengths`) jo fences ke kram me `n` lengths lautaye. Har length whole number hai.
