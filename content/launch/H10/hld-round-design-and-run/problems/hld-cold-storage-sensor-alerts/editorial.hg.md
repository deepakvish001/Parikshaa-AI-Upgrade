## Samasya

**Queue, workers, batch, checkers aur store ko ek saath tay karo, taaki alerts tez hon aur outage ka nuksaan jaldi poora ho.**

```text
Input
2
{"sensors": 2000, "every_s": 10, "part_rps": 100, "call_ms": 300, "row_ms": 2, "check_rps": 200, "sms_s": 3, "away_s": 1800, "catch_s": 600, "node_writes": 3, "node_gb": 500, "keep_days": 90, "part_price": 5, "worker_price": 30, "node_price": 50, "budget": 155}
{"sensors": 2000, "every_s": 10, "part_rps": 100, "call_ms": 300, "row_ms": 2, "check_rps": 200, "sms_s": 3, "away_s": 1800, "catch_s": 600, "node_writes": 3, "node_gb": 500, "keep_days": 90, "part_price": 5, "worker_price": 30, "node_price": 50, "budget": 154}

Output
{"partitions": 3, "workers": 3, "batch": 350, "checkers": 0, "nodes": 1}
queue:ok alerts:ok catch_up:ok store:ok cost:ok
null
no design
```

350 ke batches se 3 workers aur ek node dher nipta dete hain, aur alert phir bhi 9.25 seconds me nikal jaata hai.

## Samasya samjho

- Pipeline ka size outage ke baad wale ghante ke liye hota hai, aam ghante ke liye nahi.
- Har naya worker har batch ka bharna dheema karta hai, kyunki use readings ka chhota hissa milta hai.
- Checkers ka daam workers jitna hai, par wo batch ko das seconds ki bandish se azaad karte hain.

> **Note:** Store ko wo lena hota hai jo workers bhej sakte hain, sirf wo nahi jo sensors bhejte hain.

## Hal tak pahuncho

### Example 1: do workers ya chaar

Maan lo har second 100 readings aur 200 ke batches hain. 2 workers par batch 4 s me bharta hai, 4 workers par 8 s me. Zyada workers dher ke liye tezi laate hain, aur alerts chaar second der se jaate hain.

**Kyun ye example?** Yahan zyada machines ek zaroorat ko bigaadti hain. Aisi zaroorat kharidi nahi ja sakti; shape badalna padta hai.

### Brute force

Paanch ranges me 10^11 se zyada design hain.

### Optimal

Batch size har taraf kheenchta hai, isliye saare 500 dekho. Har ek ke liye catch up karne wale sabse kam workers behtar hain, kyunki zyada workers alerts ko der karwate hain, store par zor daalte hain aur partitions maangte hain. Phir do shapes hain. Checkers ke bina alert ka samay jaancho. Checkers ke saath bas utne lo jitne kaafi hon. Partitions aur nodes apni apni wajahon me se sabse badi maang se nikalte hain. Zyada se zyada 1000 designs me se sabse sasta rakho.

## Code likho

Input padho, `plan` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(batch sizes) hai aur extra space O(1) hai.

Aam galti: Batch ko sirf store ke liye set karna aur alerts ko busy din par test karna. Shaant din par readings dheere aati hain, batch dheere bharta hai, aur chetavni tab aati hai jab aaloo garam ho chuke hon.

**Jo tez hona chahiye use uske saath line me mat khada karo jo sasta hona chahiye.**
