College fest me open mic chal raha hai. `n` acts ek sheet par naam likhwate hain. Act `i` minute `t[i]` par sign up karta hai aur hostel `h[i]` se hai. Acts sheet ke kram me numbered hain, to `t[1] ≤ t[2] ≤ ... ≤ t[n]`.

Har act theek ek minute leta hai. Fair rakhne ke liye, jo act minute `m` par shuru hua, uske baad **usi hostel ka koi act minute `m+1` se `m+k` tak shuru nahi ho sakta**.

Har poore minute par host un acts ko dekhta hai jo sign up kar chuke hain (`t[i] ≤` ye minute), abhi perform nahi kiya, aur jinka hostel abhi allowed hai. **Unme se sheet par sabse upar wala perform karta hai.** Agar aisa koi act nahi hai, to us minute stage khaali rehta hai.

**Har act kis minute par shuru hota hai, ye batao.**

Function `stageTimes(n, k, t, h)` likho (Python aur C me: `stage_times`) jo sheet ke kram me `n` minutes lautaye.
