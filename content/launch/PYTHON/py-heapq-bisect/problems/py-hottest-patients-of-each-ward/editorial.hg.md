## Samasya

**Har ward ke `k` sabse garam patients kaun hain, ties likhne ke order mein?**

```text
Input              Output
5 2                icu gita ravi
icu ravi 1010      general om sita
general sita 990
icu gita 1030
icu anil 1010
general om 1000
```

icu mein 1010, 1030, 1010 hain: Gita aage hai aur Anil se pehle likha Ravi doosri jagah leta hai. general mein 990 aur 1000 hain, to Om Sita se pehle.

## Samasya samjho

- `readings` ek generator hai, to us par doosra loop kuch nahi dekhta.
- Wards pehli baar aane ke order mein likhe jaate hain.
- Patient ka naam repeat ho sakta hai, aur har reading alag ginti hai.

> **Note:** `k` ward se bada ho sakta hai, tab poora ward dikhta hai.

## Hal tak pahuncho

### Example 1: aakhri jagah par tie

Temperatures om 1050, raj 1000, dev 1000 aur anu 1000 lo, `k = 2`. Pehli jagah om ki. Doosri ke liye teen barabar hain, aur raj pehle likha gaya, to jawab om aur raj hai, chahe anu alphabet mein pehle ho.

**Kyun ye example?** theek cut par tie tay karti hai ki kaun print hoga hi.

### Brute force

Sabse garam bachi reading dhundho, hatao, aur `k` baar dohrao. Ek ward mein 40000 readings aur bade `k` par ye hundreds of millions steps hain.

### Optimal

Generator ek baar padho aur har reading ko dictionary mein uske ward mein jodo, jo keys ka order yaad rakhti hai. Har ward ke liye `heapq.nlargest(k, rows, key=lambda row: row[1])` call karo. Wo key par ulte stable sort jaisa chalta hai: bada pehle, barabar keys input order mein, aur sirf temperature compare hota hai. `k` list se bada ho to bhi chalta hai.

## Code likho

Input padho, `hottest` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: `(temperature, name)` ko key banana, jo barabar patients ka order badal deta hai.

**Sirf wahi compare karo jispar ranking maangi gayi hai.**
