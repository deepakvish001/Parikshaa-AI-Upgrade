Mele ke food court mein `k` counters hain. Tum **har counter se theek ek dish** lete ho. Har counter ki dishes prices ki list ki tarah di hain, aur us list mein dishes 1 se numbered hain. Tumhare paas `money` rupaye hain.

Plate matlab har counter ka ek dish number. Plate affordable hai jab uska total price `money` se zyada na ho.

**Function `best_plate(counters, money)` likho.** `counters` prices ki `k` lists ki list hai. Tuple `(count, total, plate)` return karo:

- `count`: affordable plates ki ginti. Alag dish numbers alag plates hain, chahe price same ho.
- `total`: sabse **bada** affordable total.
- `plate`: `total` tak pahunchne wale dish numbers ka tuple. Agar kai hon, to pehle counter par sabse chhota number, phir doosre par, aur aage aise hi.

Agar koi plate affordable nahi, to `(0, -1, ())` return karo.
