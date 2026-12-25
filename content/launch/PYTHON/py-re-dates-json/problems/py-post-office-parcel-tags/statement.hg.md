Post office ki machine har parcel ka ek label padhti hai. Sahi label ek tag se **shuru** hota hai:

- do capital letters (route),
- ek `-`,
- theek 4 digits (serial),
- ek `/`,
- 1 ya 2 digits (bag).

Bag ke baad label ya to khatam ho jaata hai ya space se aage badhta hai. Us space ke baad jo bhi hai wo free note hai. Jaise `KP-0042/7 fragile` sahi hai, par `to KP-0042/7` aur `KP-0042/7x` sahi nahi hain.

**Function `read_tag(label)` likho.** Sahi label ke liye tuple `(route, serial, bag)` return karo, jisme `route` string hai aur `serial` aur `bag` integers hain. Baaki har label ke liye `None` return karo.

Function ke aas paas ka program labels padhta hai aur result print karta hai.
