## Samasya

**Common factor wale shirt numbers se jude players ka sabse bada group kitna bada hai, ye nikaalo.**

```text
Input        Output
5            3
4 18 9 7 1
```

4 aur 18 dono even hain. 18 aur 9 dono 3 ke multiple hain. To 4, 18 aur 9 milkar 3 ka group banate hain, jabki 4 aur 9 me kuch common nahi.

## Samasya samjho

- Link ke liye 1 se bada common factor chahiye, jiska matlab hamesha ek common prime hai.
- Group chain se badhta hai, isliye uske do players me kuch common hona zaroori nahi.
- Number 1 ka koi prime nahi, to wo hamesha akela hai.

> **Note:** Koi link na ho tab bhi jawab 1 hai, kabhi 0 nahi.

## Hal tak pahuncho

### Example 1: teen primes se banti chain

10, 21, 15 lo. 10 aur 21 me kuch common nahi. 15 ka 10 ke saath 5 aur 21 ke saath 3 common hai, to wo dono ko jodta hai. Jawab 3 hai, aur ye 15 dekhne ke baad hi dikhta hai.

**Kyun ye example?** Jodne wala number sabse aakhir me aata hai. Jo tareeka har number ko ek baar rakhta hai aur kabhi merge nahi karta, wo 2 deta hai.

### Brute force

Har pair ka gcd lo aur graph ghoomo. 100000 players par ye lagbhag 10 billion gcd hain, bahut slow.

### Optimal

Players ko players se mat jodo. Har number ko uske primes se jodo. Sieve sabse bade number tak har value ka sabse chhota prime deta hai, to bar bar divide karke number ke primes mil jaate hain. Un sabko ek set me union karo. Phir 1 se bade number wala har player apne pehle prime ke set me hai, aur sabse badi ginti jawab hai.

## Code likho

Input padho, `largestGroup` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-largest-group-of-share-run]]

Time complexity O(A log log A + n log A), A is the largest number hai aur extra space O(A + n) hai.

Aam galti: square root par rukne wali trial division jo aakhir me bacha prime bhool jaati hai, jisse ek link kho jaata hai.

**Jab pairs bahut zyada hon, to items ko aapas me nahi, saanjhi cheez se jodo.**
