Kai "khaas number" checks ek digit loop aur ek tulna hote hain.

**Armstrong number:** k digits ho to har digit ki power k ka jod wahi number wapas de. 153 me 3 digits hain: 1 + 125 + 27 = 153, isliye ye Armstrong hai. 154 nahi: 1 + 125 + 64 = 190.

Isme **do chakkar** lagte hain: pehla digits ginta hai (k pehle chahiye), doosra powers jodta hai. Pehla chakkar number mita deta hai, isliye Udaharan 3 copy `t` par kaam karta hai. Power ek chhota `for` loop hai jo `d` ko k baar khud se guna karta hai. Hum `pow` se bachte hain: wo `double` ke saath kaam karta hai aur zara galat aa sakta hai.

**Perfect number:** apne se chhote divisors ke jod ke barabar hota hai. 28 = 1 + 2 + 4 + 7 + 14, isliye 28 perfect hai. Ye digit loop nahi, balki 1 se n − 1 tak har `i` par loop hai, jo `n % i == 0` par `i` jodta hai.

Udaharan 3 153 padhta hai aur `armstrong YES` aur `perfect NO` chhaapta hai.
