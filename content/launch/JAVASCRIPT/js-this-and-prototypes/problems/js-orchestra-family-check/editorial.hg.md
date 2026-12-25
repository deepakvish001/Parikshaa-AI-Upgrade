## Samasya

**Sirf prototype links dekhkar `instanceof` ka jawab khud kaise doge?**

```text
Input                   Output
7                       yes
family Strings -        yes
family Violin Strings   no
player asha Violin      no
ask asha Violin
ask asha Strings
ask asha Array
lit string String
```

Asha `Violin.prototype` se bani, jiska prototype `Strings.prototype` hai, phir `Object.prototype`. Isliye wo Violin aur Strings hai, Array nahi.

## Samasya samjho

- Check objects ke beech ke links ka hai, is baat ka nahi ki kis function ne banaya.
- `swap` `C.prototype` ko badal deta hai, to purane players match nahi karte.
- Primitive ki apni koi chain nahi hoti.

> **Note:** `Object.getPrototypeOf("ab")` `String.prototype` deta hai, isliye primitives ko pehle mana karo.

## Hal tak pahuncho

### Example 1: doosre section mein gaya player

Sections `Drums` aur `Bass` lo aur `Drums` se player `neel`. `move neel Bass` ke baad uska pehla link `Bass.prototype` hai, phir `Object.prototype`. `Drums` poochne par dono links aur ant ka `null` bina match ke nikal jaate hain: `no`.

**Kyun ye example?** jawab links ki abhi ki haalat se aata hai, itihaas se nahi.

### Brute force

Chain ke har link ko array mein daalo aur phir array mein dhoondo. Sahi hai, par list ki zaroorat nahi, chalte chalte hi compare ho sakta hai.

### Optimal

Jo object ya function nahi, uske liye `false` do. Phir `link` ko value ka prototype banao aur `null` tak loop chalao; pehla link jo `C.prototype` hi ho, wahan `true` do.

## Code likho

Input padho, `isA` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * d) hai aur extra space O(q) hai.

Aam galti: sirf pehla link compare karna, jo har inherited section par fail hota hai.

**`instanceof` chain mein upar chadhkar ek object dhoondna hai.**
