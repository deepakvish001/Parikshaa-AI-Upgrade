Tum headlamp lekar tunnel me junction `1` se junction `n` tak jaate ho. **Wo sabse chhota battery size `B` nikalo jisse tum `T` minute ki walking ke andar junction `n` pahunch sako**, ya `-1` agar koi bhi battery kaafi nahi.

- Tunnels dono taraf chali ja sakti hain. `len` length ki tunnel me `len` minute lagte hain, aur utne saare minute headlamp jalta hai.
- Battery me `B` minute ki roshni aati hai. Shuru me wo full hai.
- Kuch junctions par **charging room** hai. Jab bhi aise junction par pahunchte ho, battery turant phir `B` ho jaati hai.
- Andhere me kabhi nahi chal sakte. Roshni theek us pal khatam ho sakti hai jab tum charging room wale junction par, ya junction `n` par, pahuncho.
- Kisi junction ya tunnel se ek se zyada baar guzar sakte ho.

Function `smallestBattery(n, rooms, tunnels, limit)` likho (Python aur C me: `smallest_battery`) jo ye number lautaye.
