## Samasya

**Aisa machine type aur shards ki ginti dhoondo jo aakhri saal ka data aur peak ke writes utha le, owner search ko tez rakhe aur budget me rahe.**

```text
Input
2
{"gb_now": 9000, "gb_year": 1000, "years": 3, "writes": 2000, "big_percent": 125, "hot_percent": 150, "find_ms": 20, "ask_ms": 5, "limit_ms": 100, "machines": [[2000, 1000, 100], [4000, 1000, 210]], "budget": 1000}
{"gb_now": 9000, "gb_year": 1000, "years": 3, "writes": 2000, "big_percent": 125, "hot_percent": 150, "find_ms": 20, "ask_ms": 5, "limit_ms": 60, "machines": [[2000, 1000, 100], [4000, 1000, 210]], "budget": 1100}

Output
{"machine": 0, "shards": 10}
size:ok writes:ok search:ok cost:ok
{"machine": 1, "shards": 5}
size:ok writes:ok search:ok cost:ok
```

Sasti machine ko apni chhoti disk ki wajah se 10 shards chahiye; jab search sirf 8 se pooch sakta ho, to badi disk wale 5 shards bachte hain.

## Samasya samjho

- Data aur writes unhi shards se do alag sawaal hain.
- Sabse bhara shard faisla karta hai, ausat shard nahi.
- Har naya shard saare shards wale search ko lamba karta hai.

> **Note:** Plot number se lookup sirf ek shard se poochta hai. Owner wala search dheema hai kyunki records owner ke hisaab se nahi bante.

## Hal tak pahuncho

### Example 1: do zarooratein, wahi shards

Maan lo data 7 disks bharta hai aur writes 4 machines ko busy rakhte hain. 7 shards hon to har machine ke paas writes ke liye jagah bachi rehti hai, isliye aur kuch nahi chahiye. Writes badh kar 9 machines jitne ho jaayein to 9 shards bante hain aur disks thodi khaali rehti hain.

**Kyun ye example?** Kabhi data faisla karta hai, kabhi writes. Jo sirf ek ko dekhta hai wo aadhi baar hi sahi hota hai.

### Brute force

Zyada se zyada 5 types aur har ek ke 200 shards, yaani har case me 1000 design, jo yahan kaafi tez hai.

### Optimal

Har type ke liye do baar divide karo: data ko us jagah se jo ek disk par use ho sakti hai, aur writes ko un writes se jo ek machine par allowed hain. Dono me sabse bhare shard ka apna percent lagao. Bada result lo, aur yaad rakho ki shard ek hi ho to percent nahi lagta. Isse zyada shards mehenge hain aur search ko lamba karte hain, isliye har type ke liye bas yahi number jaanchna kaafi hai.

## Code likho

Input padho, `plan` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(machines) hai aur extra space O(1) hai.

Aam galti: Shards ki dono gintiyan jod dena, ya sirf data se size tay karna kyunki wahi number sabko pata hota hai.

**Shards ki ginti ek baar data se aur ek baar writes se nikaalo, sabse bhare shard ke hisaab se, aur jo number bada ho utne banao.**
