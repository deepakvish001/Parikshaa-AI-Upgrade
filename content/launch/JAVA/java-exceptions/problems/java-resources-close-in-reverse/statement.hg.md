Class `Device` aur method `operate` likho: `k` machines ek-ek karke chalu karo aur **ulte order mein** band karo, kuch bigde tab bhi.

- `Device` try-with-resources mein chale. `new Device(name, broken, log)` `log` mein `+name` jodta hai. `broken` true ho to message `broken name` ke saath `IllegalStateException` aur kuch nahi jodta. Band hone par `-name`.
- `static void operate(String[] names, int broken, boolean fail, List<String> log)`: `names[0]`, `names[1]` waghera chalu karo. Machine number `broken` (1 se) kharab; `0` matlab koi nahi. Sab chalu hone par `log` mein `work`, phir `fail` true ho to `IllegalStateException("work failed")` throw karo.

Exceptions `operate` se bahar jaayein. Program unhe pakad kar `error` aur message jodta hai aur log print karta hai.
