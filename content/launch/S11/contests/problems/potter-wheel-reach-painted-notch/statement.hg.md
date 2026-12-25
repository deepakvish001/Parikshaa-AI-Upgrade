Meena ke chaak ke kinare par `m` khaanche hain, gol ghere me `0` se `m - 1` tak number kiye hue. Mitti ka ek dot khaanche `0` par se shuru karta hai.

Wo `n` baar chaak ghumati hai, ek tay kram me. Turn number `i` dot ko theek `i` khaanche khiskata hai. Har turn me wo sirf disha chunti hai: **clockwise** me `i` judta hai, **anticlockwise** me `i` ghatta hai. Number gole me ghoom jaate hain.

Saare `n` turns ke baad dot khaanche `t` par rukna chahiye. Anticlockwise turns se uski kalai thakti hai.

**Aisa tareeka batao jisme anticlockwise turns sabse kam hon.** Agar kisi bhi disha-chunav se `t` par nahi pahunch sakte, to wo batao.

Function `turnWheel(n, m, t)` likho (Python aur C me: `turn_wheel`) jo un turns ke number lautaye jo anticlockwise karne hain.
