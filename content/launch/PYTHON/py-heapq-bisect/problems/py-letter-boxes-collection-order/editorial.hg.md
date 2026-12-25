## Samasya

**Kai endless sorted streams ko ek sorted stream ki tarah kaise padhein?**

```text
Input         Output
2 5           0 temple
temple 0 10   5 bazaar
bazaar 5 5    10 temple
              10 bazaar
              15 bazaar
```

Temple box 0, 10, 20 par due hai aur bazaar box 5, 10, 15 par. Minute 10 par dono due hain, aur temple box list mein pehle tha.

## Samasya samjho

- Har stream apne aap badhta hai, isliye uska sabse chhota bacha pair hamesha agla hi hai.
- Sirf pehle `m` pairs liye jaate hain, isliye kisi ko ant tak padhna mana hai.
- Same minute par list ka order chalta hai, alphabet ka nahi.

> **Note:** tumhe iterable return karna hai; generator ya merge object dono theek hain.

## Hal tak pahuncho

### Example 1: tie wali do speeds

`pin` har 3 minute aur `oak` har 2 minute lo, dono 0 se, aur `pin` list mein pehle. Heads 0 aur 0 hain, to pin, phir oak. Ab heads 3 aur 2 hain, to 2 par oak, phir 3 par pin, phir 4 par oak. Minute 6 par dono phir due hain aur pin pehle jaata hai, chahe oak alphabet mein pehle ho.

**Kyun ye example?** isse dikhta hai ki tie list mein jagah se suljhti hai.

### Brute force

Har stream ka agla pair rakho aur har output line ke liye saare `k` dekho. 1000 boxes aur 20000 lines par ye 20 million baar dekhna hai.

### Optimal

`heapq.merge` har stream ka ek pair heap mein rakhta hai. Wo sabse chhota deta hai, phir usi stream se bas ek aur pair padhta hai. Isliye endless streams se dikkat nahi aur har line lagbhag `log k` leti hai. `key` ke bina wo poore pairs compare karta, to tie naam se suljhti. `key=lambda pair: pair[0]` se sirf minute compare hota hai, aur barabar minute arguments ke order mein rehte hain.

## Code likho

Input padho, `timetable` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(m log k) hai aur extra space O(k) hai.

Aam galti: kisi stream par `sorted` ya `list` chalana, jo kabhi wapas nahi aata.

**Sorted inputs ko dobara sort nahi, sirf merge karna hota hai.**
