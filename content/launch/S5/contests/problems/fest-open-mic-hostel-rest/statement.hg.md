Har act kis minute shuru hota hai, ye nikaalo, jab perform karne ke baad hostel ko `k` minute rest karna padta hai.

`n` acts sheet par naam likhte hain. Act `i` minute `t[i]` par sign up karta hai aur hostel `h[i]` ka hai. Acts sheet ke order me numbered hain, to `t[1] ≤ t[2] ≤ ... ≤ t[n]`.

Har act ek minute ka hai. Minute `m` par shuru hue act ke baad **usi hostel ka koi act minutes `m+1` se `m+k` tak shuru nahi ho sakta**.

Har poore minute par, jo acts sign up kar chuke (`t[i] ≤` ye minute), perform nahi hue aur jinka hostel abhi allowed hai, unme se **sheet par sabse upar wala perform karta hai**. Koi na ho to us minute stage khaali.

**`n` start minutes sheet ke order me lautao.**

Function `stageTimes(n, k, t, h)` likho (Python aur C me: `stage_times`).
