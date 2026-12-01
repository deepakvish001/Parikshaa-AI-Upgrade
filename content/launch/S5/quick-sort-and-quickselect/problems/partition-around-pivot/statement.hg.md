Shanti Niketan school me sports day hai, aur PT teacher Rawat sir ek game ke liye `n` students ki line laga rahe hain. Har student ke haath me ek card hai jis par ek number likha hai. Line aage se, card `a[0]`, peeche tak, card `a[n-1]`, jaati hai.

Rawat sir ek number `x` pukaarte hain. Phir line badalti hai:

- jiska card **`x` se chhota** hai, wo line ke aage wale hisse me aata hai;
- jiska card **`x` ke barabar** hai, wo beech wale hisse me khada hota hai;
- jiska card **`x` se bada** hai, wo peeche wale hisse me jaata hai.

Koi apne hisse ke kisi student se aage nahi nikalta. Har hisse ke andar students wahi kram rakhte hain jo purani line me tha. Ise **stable** split kehte hain.

Number `x` bas pukaara jaata hai. Wo kai cards par ho sakta hai, ek card par, ya kisi card par nahi. Agar kisi hisse me koi nahi, to wo khaali hai.

**Nayi line print karo, aur phir teeno hisson me students ki ginti.**

Ek function `stableThreeWay(a, x, cnt)` likho (Python aur C me: `stable_three_way`) jo nayi line lautaye aur `cnt` me teeno sizes bhare. Python me jodi `(res, cnt)` lautao. C me function `n` bhi leta hai aur nayi line ek array `res` me likhta hai. Extra arrays use kar sakte ho; in place kaam karna zaroori nahi.
