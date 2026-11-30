**Flag** ek `bool` (C++) ya `boolean` (Java) variable hai jo loop chalte waqt ek baat yaad rakhta hai, aksar "kya humein abhi tak mila?". Is pattern ke teen kadam hain:

1. **Loop se pehle**, flag ko wo jawab do jo kuch na milne par doge: `isPrime = true` matlab "abhi tak koi divisor nahi mila".
2. **Loop ke andar**, jab cheez mil jaaye, flag badlo (`isPrime = false`) aur aksar `break` karo, kyunki ek divisor kaafi hai.
3. **Loop ke baad**, flag dekho aur jawab chhaapo.

Udaharan 4, neeche ke dry run me, isi tarah jaanchta hai ki n prime hai ya nahi. Sabse aam galti hai loop ke andar hi faisla karna:

```text
for each d: if n % d == 0 print "not prime", else print "prime"
```

35 ke liye ye d = 2 par "prime" bol deta hai, sirf isliye ki 2 se 35 nahi bantta. Ek d kuch saabit nahi karta; **har** d fail hone ke baad hi "prime" keh sakte ho. Flag isi ka intezaar karta hai.

`break` ke bina bhi flag wahi jawab deta hai; `break` sirf time bachata hai. 10^9 ke paas ke even n ke liye ye lagbhag n rounds ki jagah 1 round ke baad ruk jaata hai.
