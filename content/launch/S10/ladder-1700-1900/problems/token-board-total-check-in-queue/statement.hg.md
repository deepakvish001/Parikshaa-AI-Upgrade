`n` passengers ke paas tokens `1, 2, ..., n` hain, aur tum tay karte ho ki wo check-in desk par kis order me aayenge. Har passenger ke serve hone ke baad board **ab tak ka sabse bada token** dikhata hai. To board theek `n` baar ek number dikhata hai.

**Aisa order batao jisme board ke `n` numbers ka jod theek `s` ho.** Agar kai order chalte hain, to lexicographically sabse chhota do: jis pehli jagah par do order alag hain, wahan chhota token jeetta hai.

Function `buildQueue(n, s)` likho (Python aur C me: `build_queue`) jo order lautaye. Agar koi order nahi chalta, to khaali list lautao (C me: `0` lautao).
