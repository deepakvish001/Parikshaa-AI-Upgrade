Ek bicycle catalogue har model ka gear ratio chhaapta hai: aage wale sprocket ke daant `p` bata peeche wale sprocket ke daant `q`. Ratio **point ke baad theek `d` digits tak round** hota hai, aur aadha upar round hota hai. To chhapi value `v` ka matlab hai `v - 0.5 * 10^-d ≤ p / q < v + 0.5 * 10^-d`.

Dukaandaar ko sirf chhapi value dikhti hai. **Aise positive poore numbers `p` aur `q` dhoondo jo yahi chhapi value dete hain, aur `q` jitna ho sake chhota ho.** Agar us `q` ke saath kai `p` chalte hain, to sabse chhota `p` lo. Yahan sprocket me kitne bhi daant ho sakte hain.

Value do poore numbers me di jati hai: `x`, yaani bina point wali chhapi value, aur `d`. Jaise chhapi value `3.14` ka matlab `x = 314`, `d = 2`.

Function `smallestGear(x, d)` likho (Python aur C me: `smallest_gear`) jo `p` aur `q` lautaye.
