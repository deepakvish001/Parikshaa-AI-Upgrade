## Samasya

**Saari books aise kaise scan karein ki kabhi `k` se zyada andar na hon aur koi scanner khaali na baitha rahe?**

```text
Input    Output
3 2      peak 2
4 0 11   start 0 0 1
1 0 22   codes 11 22 33
2 0 33
```

Books 0 aur 1 time 0 par dono scanners le leti hain. Book 1 ko ek unit chahiye, isliye book 2 time 1 par andar jaati hai jab book 0 abhi andar hai.

## Samasya samjho

- `scan(i)` ek coroutine hai; wo tabhi chalta hai jab tum use await karo.
- Jam ek exception hai, aur uske baad scanner khaali hai.
- Andar jaane ke times batate hain ki koi khaali scanner wait par to nahi raha.

> **Note:** clock tumhare aas paas wale program ki hai, isliye tumhare code ko `sleep` ki zaroorat nahi.

## Hal tak pahuncho

### Example 1: ek lambi book, do chhoti

Do scanners lo aur scan times 5, 1, 1. Books 0 aur 1 time 0 par andar jaati hain. Book 1 time 1 par nikalti hai aur tabhi book 2 andar jaati hai. Wo time 2 par nikalti hai, aur book 0 time 5 par. Jo solution poore group ka wait kare, wo book 2 ko time 5 par hi shuru karega.

**Kyun ye example?** lambi book limit aur group ka farak dikhati hai.

### Brute force

Har `k` scanner ke liye uske free hone ka time rakho, aur har book sabse pehle free hone wale ko do. Ye times kaagaz par nikaal deta hai, par tumhara function ise use nahi kar sakta, kyunki use pata nahi ki scan kitna lamba hai. Cost `O(n * k)` hai.

### Optimal

`asyncio.gather` se har book ka ek coroutine shuru karo; ye results ko books ke order mein bhi rakhta hai. Sab ek `asyncio.Semaphore(k)` share karte hain. Semaphore mein ek counter hota hai: andar jaane par ghatta hai, bahar aane par badhta hai, aur jise zero mile wo so jaata hai. Sone wale maangne ke order mein jagte hain, isliye books number order mein andar jaati hain. `async with` block kaise bhi khatam ho, jagah wapas kar deta hai.

## Code likho

Input padho, `scan_all` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: haath se `acquire` aur `release` bulana, aur `Jam` aane par `release` chhod dena. `k` jams ke baad koi andar nahi ja sakta aur program atak jaata hai.

**Semaphore batata hai kitne ek saath chalein; `async with` har jagah wapas laata hai.**
