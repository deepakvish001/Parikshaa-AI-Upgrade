## Samasya

**Sabse bada h batao jiske liye kam se kam h pedon ne kam se kam h tokri di ho.**

```text
Input           Output
7               4
0 1 2 4 5 7 9
```

4, 5, 7 aur 9 tokri wale ped chaar hain aur har ek ne kam se kam 4 di. 5 ke liye paanch ped chahiye jinhone 5 ya zyada di ho, par sirf 5, 7 aur 9 aate hain.

## Samasya samjho

- List pehle se chhote se bade kram me sorted hai.
- Index `i` se end tak `n - i` ped hain, aur har ek ne kam se kam `baskets[i]` di.
- Jawab 0 aur `n` ke beech hota hai.

> **Note:** Dobara sort mat karo aur search me poori list mat padho; sorted order ka fayda hi jump karna hai.

## Hal tak pahuncho

### Example 1: ek line me chhe ped

0, 2, 2, 3, 8, 8 lo. Index 2 par value 2 hai aur 4 ped bache hain: 2 kam hai. Index 3 par value 3 hai aur 3 ped bache hain: ye kaafi hai. Aisa pehla index 3 hai, to jawab 3 hai.

**Kyun ye example?** Value 3 bache pedon ke barabar hai, aur isi jagah galat comparison phisalta hai.

### Brute force

Har h ko n se neeche tak try karo aur har baar achhe ped gino. n = 100000 aur chhote jawab par ye karib 10 billion checks hai.

### Optimal

Daayein chalte hue values kabhi ghat-ti nahi aur ginti `n - i` hamesha ghat-ti hai. Isliye test `baskets[i] >= n - i` pehle false rehta hai, phir hamesha true. Pehla true index `i` binary search karo. Jawab `n - i` hai; koi true na ho to `i`, `n` ban jaata hai aur jawab 0. Interview me agla sawaal unsorted list ka hota hai, jahan n tak ki values ginte hain.

## Code likho

Input padho, `hIndex` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-orchard-honour-number-run]]

Time complexity O(log n) hai aur extra space O(1) hai.

Aam galti: `>=` ki jagah `>` likhna, ya pedon ki ginti ki jagah us index ki value lauta dena.

**Sorted list me h-index wahi pehli jagah hai jahan value bache pedon ke liye kaafi badi ho.**
