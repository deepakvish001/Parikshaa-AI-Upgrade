Ek chaak par `m` khaanche hain, gol ghere me `0` se `m - 1` tak number kiye hue, aur ek dot khaanche `0` se shuru karta hai.

`n` turns ek tay kram me hote hain. Turn number `i` dot ko theek `i` khaanche khiskata hai. Tum sirf disha chunte ho: **clockwise** me `i` judta hai, **anticlockwise** me `i` ghatta hai. Number gole me ghoom jaate hain.

Saare `n` turns ke baad dot khaanche `t` par rukna chahiye.

**Aisa tareeka batao jisme anticlockwise turns sabse kam hon.** Agar kisi bhi disha-chunav se `t` par nahi pahunch sakte, to wo batao.

Function `turnWheel(n, m, t)` likho (Python aur C me: `turn_wheel`) jo un turns ke number lautaye jo anticlockwise karne hain.
