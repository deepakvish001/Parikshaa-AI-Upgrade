Ilaaj se pehle hospital ki nurse `k` machines ek ke baad ek on karti hai. Ilaaj ke baad unhe **ulte order mein** off karna hota hai, kuch galat ho tab bhi.

**Class `Device` aur method `operate` likho.**

- `Device` try-with-resources mein use ho sake. `new Device(name, broken, log)` `log` mein `+name` jodta hai. Par agar `broken` true hai, to wo `IllegalStateException` throw karta hai, message `broken name`, aur kuch nahi jodta. Device close karne par `-name` judta hai.
- `static void operate(String[] names, int broken, boolean fail, List<String> log)` machines `names[0]`, `names[1]`, aur aage on karta hai. Machine number `broken` (1 se gino) kharab hai; `0` matlab koi nahi. Sab on ho jaane par wo `log` mein `work` jodta hai, aur `fail` true ho to uske baad `IllegalStateException("work failed")` throw karta hai.

Exceptions `operate` se bahar jaani chahiye. Aas paas ka program unhe catch karta hai, `error` aur message jodta hai, aur log print karta hai.
