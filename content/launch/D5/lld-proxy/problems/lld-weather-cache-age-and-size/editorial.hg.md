## Samasya

**Dheeme station ke jawab rakho, umar aur size ki limit ke andar, aur uske kharab hone par bhi kaam chalao.**

```text
Input             Output
9                 pune:30
cache home 10 2   pune:30
temp pune 30      goa:0
ask home pune     pune goa
temp pune 33      pune goa
tick 10
ask home pune
ask home goa
cities home
log
```

pune minute 0 par laaya gaya. Minute 10 par umar 10 hai, abhi allowed, isliye 30 milta hai jabki ab 33 hai.

## Samasya samjho

- Umar laane ke waqt se ginti hai. Nikalne ka kram aakhri call se.
- `down` koi mausam nahi hai. Use rakhna nahi hai, aur uski wajah se kisi city ki jagah nahi jaani chahiye.
- Zyada purana jawab bhi kaam ka hai jab station down ho.

> **Note:** Ye caching proxy hai. Nikalne ke is niyam ko LRU, least recently used, kehte hain.

## Hal tak pahuncho

### Example 1: kisaan ka phone jisme ek hi sheher ki jagah hai

`maxAge` 5 hai aur `maxSize` 1. Nashik minute 0 par laaya gaya. Minute 7 par station down hai: Nashik purana jawab deta hai, aur Satara `down`, jabki Nashik rehta hai. Minute 8 par station chalta hai, Satara laaya jaata hai, aur Nashik nikalta hai.

**Kyun ye example?** Dikhta hai ki sirf asli jawab hi doosri city ko nikaal sakta hai.

### Brute force

Har entry ko aakhri call ka counter do aur sabse chhota dhoondho. Sahi hai, par ek aur number har method mein sahi rakhna padta hai.

### Optimal

Collection ka kram hi aakhri calls ka kram ho. Call apni city ko ant mein le jaati hai, pehli wali agli nikalne wali hai, aur counter ki zaroorat nahi. Entry mein jawab aur laane ka minute hai aur wo kabhi nahi badalti. `report` niyam jaisa hi padha jaata hai: taaza, poocho, fail, jagah banao, rakho.

```text
  caller ----> «interface» Weather <-----------+
                  report(city)                 | real
                   ^          ^                |
                   |          |                |
              Station     CachedWeather -------+
        (the program's)   report, forget, cities
                              |         |
                              v         v 0..maxSize
                  «interface» Clock    kept answer
                       now()           city, word, fetched at
```

## Code likho

Ek `CachedWeather` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) for a kept answer, O(s) when room is made hai aur extra space O(s) hai.

Aam galti: Dono kaamon ke liye ek hi time stamp. Hit use naya kar de to har minute poochhi jaane wali city din bhar subah ka mausam dikhati hai.

**Umar jawab ki hoti hai, kram poochhne ka; dono ko alag rakho.**
