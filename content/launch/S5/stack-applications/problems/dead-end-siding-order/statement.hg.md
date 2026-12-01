Itarsi junction par ek goods rake main line par apne coaches order me le kar aata hai: pehle coach 1, phir coach 2, aur aise hi coach `n` tak. Main line ke bagal me ek **dead-end siding** hai: ek chhota track jo ek taraf se band hai, to coaches sirf uske khule end se andar ja aur bahar aa sakte hain. Jo coach sabse baad me andar gaya wahi sabse pehle bahar aa sakta hai.

Shunting staff do tarah ke moves kar sakta hai:

- `I`: main line ka agla aane wala coach siding ke **andar** le jao;
- `O`: siding ke khule end wala coach departure line par **bahar** le jao.

Koi coach main line se seedha departure line par nahi ja sakta: use siding se guzarna hoga. Coaches ko departure line par ek diye gaye order `p_1, p_2, …, p_n` me pahunchna hai.

**Har order ke liye moves ko `I` aur `O` ki string ki tarah print karo, ya `NO` agar wo order nahi ban sakta.** Jab order ban sakta hai, moves hamesha wahi hote hain, to jawab unique hai.

Ek function `sidingMoves(n, p)` likho (Python aur C me: `siding_moves`) jo moves lautaye, ya bataye ki order namumkin hai.
