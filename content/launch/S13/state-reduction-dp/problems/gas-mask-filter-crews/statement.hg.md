Ek mine tunnel `n` metres lambi hai. Gas ke `k` kinds hain, number `0` se `k - 1`, aur har metre me inme se koi bhi ho sakti hain. Number `gas[i]` batata hai ki metre `i` me kya hai: ye wahan maujood saare kinds `g` ke `2^g` ka jod hai. Yaani `gas[i] = 5` ka matlab kinds `0` aur `2`, aur `gas[i] = 0` ka matlab saaf hawa.

Tunnel ko padosi metres ke ek ya zyada **stretches** me kaata jaata hai, aur har metre theek ek stretch me hota hai. Ek crew ek stretch saaf karti hai. Uske saare log poore stretch me ek hi mask pehente hain, aur mask me har us gas kind ke liye ek filter chahiye jo stretch me kahin bhi maujood ho.

- `f` filters wale mask se ek metre saaf karne ka kharcha `price[f]` hai. Zyada filters kabhi saste nahi hote: `price[0] ≤ price[1] ≤ ... ≤ price[k]`.
- Har crew ka ek baar `setup` kharcha bhi lagta hai.

**Poori tunnel saaf karne ka sabse kam total kharcha batao.**

Function `cheapestClearing(n, k, setup, price, gas)` likho (Python aur C me: `cheapest_clearing`) jo ye kharcha lautaye.
