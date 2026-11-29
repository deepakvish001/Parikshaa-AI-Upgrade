Sunrise Public School ke gate ke paas highway par ek speed camera laga hai. Wahan se guzarne wali har gaadi check hoti hai. Agar koi gaadi **speed limit se tez** chalti hai, to camera traffic police booth me alarm bajata hai.

Havaldar Pinto har din ke liye jaanna chahte hain ki **us din alarm kitni baar baja**.

Camera ka software teen hisson ke aas-paas pehle se likha hai:

- ek **global counter** `rings`, jise har function dekh sakta hai;
- `newDay()`, jo har din ki shuruaat me bulaya jaata hai: ise `rings` ko wapas `0` karna hai;
- `ring(speed, limit)`, jo har gaadi ke liye ek baar bulaya jaata hai: jab `speed > limit` ho to ise `rings` me `1` jodna hai.

**`newDay` aur `ring` likho.** Aas-paas ka program din padhta hai, har din `newDay()` ek baar aur har gaadi ke liye `ring(speed, limit)` ek baar bulata hai, aur phir us din ka `rings` print karta hai.

Jo gaadi **theek** limit par hai, wo alarm nahi bajati. Jis din koi tez nahi chala, us din `0` print hota hai.
