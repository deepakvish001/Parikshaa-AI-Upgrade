Aksar sawaal ye bhi poochhta hai ki **kahan**: kaunse din? 3 aur integers rakho:

- `start`: abhi wali run kahan shuru hui. Naya shuru karte waqt `start = i` set karo.
- `bestL` aur `bestR`: `best` ke peechhe wala block. Jab `cur > best` ho, `bestL = start` aur `bestR = i` copy karo.

**Ties.** Kai blocks ka best jod same ho sakta hai. Ek niyam chuno, aur code ko usse milaao:

- `cur > best` (strict) pehla mila block rakhta hai, jo **sabse pehle khatam** hota hai. `>=` ke saath aakhri wala rehta hai.
- `cur < 0` par naya shuru karo, aur `cur == 0` par jodo. Tab jod 0 wali run judi rehti hai, to block **jitna jaldi ho sake shuru** hota hai. `cur <= 0` par naya shuru karne se sabse der wala start milta hai.

Koi niyam apne aap sahi nahi. Problem statement faisla karta hai. Use padho, phir `2 -2 5` jaisa tie test karo, jahan `2 -2 5` aur akela `5` dono 5 dete hain.

**Hal kiya udaharan 2** Arjun ka hai, jo scooter par khana deliver karta hai. Har din ka number uski kamaai minus petrol hai. Uski best run din 2 se 8 tak hai, total 1050 rupees.

Us run ke andar 600 rupees ka loss bhi hai. Kyun? Us din se pehle run me 750 rupees the, to loss ke baad bhi 150 bache. Run kabhi negative nahi hui, isliye Kadane ne use rakha.
