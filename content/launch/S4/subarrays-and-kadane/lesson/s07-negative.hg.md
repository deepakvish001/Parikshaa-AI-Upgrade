Ek thandi hafte me ek chai ki dukaan ko har din nuksaan hota hai: `-4 -2 -7 -3`. Best block kya hai?

Subarray me kam se kam 1 element hota hai, jab tak problem khaali block allow na kare. To jawab sabse kam bura din hai: -2, din 2 par. Ye 0 nahi hai.

Bahut log `best = 0` aur `cur = max(0, cur + x)` likhte hain. Mile-jule arrays par ye chal jaata hai, to bug chhup jaata hai. Sab-negative array par ye 0 print karta hai. Ye ek **khaali** block ka jod hai, jo allowed nahi tha.

2 safe shuruaat hain:

- C++ me `best = LLONG_MIN`, ya Java me `Long.MIN_VALUE`. Phir har element ke baad `best = max(best, cur)` karo.
- Ya `best = a[0]` aur `cur = a[0]` set karo, aur loop index 1 se shuru karo.

Minimum value me kabhi kuch mat jodo. `LLONG_MIN + (-1)` overflow hota hai. Isiliye `cur` `a[0]` se shuru hota hai, aur sirf `best` minimum se.

Kuch problems khaali block allow karte hain ("tum kuch na chun kar 0 bhi le sakte ho"). Tab jawab `max(0, kadane)` hai. Statement padho, aur interview me apna niyam bol kar batao.

> **Note:** Har Kadane code ko 3 inputs par test karo: sab-negative array, 1 element ka array, aur ek tie. Zyaadatar galat jawab inme se 1 par fail hote hain.
