`n` tractor kiraye par hain. Tractor `i` se `h` ghante ke kaam ka kharch `fee[i] + rate[i] * h` rupaye hai. Is gaon me kaam `1` se `H` tak poore ghanton ke hote hain.

Tractor `h` ghante **jeetta** hai agar us kaam ke liye koi doosra tractor usse sasta nahi (barabari bhi jeet hai). Kuch maalik kabhi nahi jeette. Har maalik poochta hai: "Agar **sirf main** apna hourly rate poore `d` rupaye ghata doon, aur baaki koi kuch na badle, to sabse chhota `d` kya hai jisse main **kam se kam ek** lambai ka kaam jeet jaaun?"

Fee waisi hi rehti hai. Naya rate `0` ho sakta hai, par negative nahi.

**Har tractor ke liye sabse chhota aisa `d` batao.** Wo pehle se jeetta ho to `0`, aur rate `0` karke bhi na jeete to `-1`.

Function `rateCuts(n, H, fee, rate)` likho (Python aur C me: `rate_cuts`) jo ye `n` values lautaye.
