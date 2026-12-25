## Samasya

**Kai groups ke baad 32-bit counter kya dikhata hai, wo kitni baar ghooma, aur asal mein kitne log nikle?**

```text
Input          Output
2 4294967290   2 1 8
3 5
```

Counter 4294967290 se shuru hota hai. 3 jodne par 4294967293. 5 jodne par sabse badi value paar ho jaati hai aur 2 bachta hai, yaani ek turn. Kul 8 log nikle.

## Samasya samjho

- Counter mein sirf 32 bits hain, to wo har poora chakkar bhool jaata hai.
- Jo counter bhoolta hai use turns aur asli total yaad rakhte hain.
- Start ki value logon mein nahi ginti.

> **Note:** ek group kabhi ek poore chakkar se bada nahi hota, to ek addition mein counter zyada se zyada ek baar ghoomta hai.

## Hal tak pahuncho

### Example 1: ant ke paas do groups

Maano counter 4294967294 dikhata hai. 1 ka group 4294967295 deta hai, koi turn nahi. 3 ka group 2 deta hai: yeh 4294967295 se chhota hai, to ek turn gino. Log 4 hain, aur counter 2 dikhata hai.

**Kyun ye example?** isme ant tak pahunchne wala step bhi hai aur use paar karne wala bhi.

### Brute force

Asli total ko bahut bade number mein rakho aur ant mein 4294967296 se divide karo. Python yeh aaram se karta hai; C mein pata hona chahiye ki kaunsa type kaafi bada hai, aur yahan total lagbhag 2 * 10^14 tak jaa sakta hai.

### Optimal

C batata hai ki unsigned overflow mein kya hota hai: result asli sum ka modulo 2^32 hota hai. To har group `uint32_t` mein jodo aur compare karo: nayi value purani se chhoti hai to ant paar hua. Wahi group `uint64_t` mein bhi jodo, asli total ke liye, usme bahut jagah hai.

## Code likho

Input padho, `count_gate` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: total ko 32 bits mein rakhna, ya `now + group > UINT32_MAX` check karna, jo kabhi true nahi hota kyunki sum pehle hi ghoom chuka hai.

**Unsigned numbers niyam se ghoomte hain; result chhota hona iska signal hai, aur total 64 bits mein rakho.**
