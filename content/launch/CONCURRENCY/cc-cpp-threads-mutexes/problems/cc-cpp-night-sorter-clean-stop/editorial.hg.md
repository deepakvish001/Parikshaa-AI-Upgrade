## Samasya

**Workers ke pool ko aise kaise rokein ki queue mein kuch na khoye aur koi hamesha ke liye na soye?**

```text
Input          Output
2              3 60 2 0
2 3 10 20 30   0 0 0 0
4 0
```

Pehli raat do workers ke paas ek ek letter hai aur teesra wait karta hai, to ek saath zyada se zyada do handle hote hain, aur `shutdown` lautne tak teeno ho chuke hain. Doosri raat kuch handle nahi karna, phir bhi chaar soye workers ko jagana hai.

## Samasya samjho

- Count aur sum `shutdown` ke lautte hi padhe jaate hain, to tab tak kaam khatam hona chahiye.
- Teesra number dikhata hai ki workers sach mein saath chalte hain.

> **Note:** late `post` ko `false` return karna hai, jo `0` print hota hai.

## Hal tak pahuncho

### Example 1: bache letters ke saath band karna

Ek worker aur letters 4, 6, 9 lo. Worker ke paas 4 hai jabki 6 aur 9 wait kar rahe hain. `shutdown` flag set karta hai. Worker 4 khatam karta hai, dekhta hai ki queue khaali nahi, aur 6 leta hai, phir 9. Tab queue khaali hai aur flag set hai, to wo lautta hai aur `join` ho jaata hai.

**Kyun ye example?** stop tab aata hai jab kaam abhi baaki hai, aur letters yahin khote hain.

### Brute force

`shutdown` call karne wala thread bache letters khud handle kar le. Letters bach jaate hain, par `handle` ab ek ke baad ek chalta hai, aur soye worker ko phir bhi jagana padta hai tabhi `join` lautega.

### Optimal

Ek mutex, ek condition variable, ek queue aur ek flag rakho. Worker tab tak wait karta hai jab tak letter na ho ya flag set na ho. Wo tabhi lautta hai jab queue khaali ho, to stop kabhi letter nahi chhodta. `handle` se pehle wo unlock karta hai, taaki doosre kaam kar sakein aur `post` na ruke. `shutdown` lock mein flag set karta hai, `notify_all` karta hai kyunki har sone wale ko sunna hai, aur joinable threads ko join karta hai, isliye doosri call se kuch nahi bigadta.

## Code likho

Ek `Sorter` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(m + k) hai aur extra space O(m) hai.

Aam galti: shutdown par `notify_one` karna; ek worker nikalta hai, baaki sote rehte hain, aur `join` kabhi nahi lautta.

**Stop ka matlab hai "queue ka kaam khatam karo, phir jao", aur ye sabko batana padta hai.**
