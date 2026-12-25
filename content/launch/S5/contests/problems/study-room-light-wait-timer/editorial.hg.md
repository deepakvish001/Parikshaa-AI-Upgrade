## Samasya

**Sabse chhota waiting time `k` batao jisse study room ki light zyada se zyada `m` baar on ho.**

```text
Input   Output
5 2     3
0 5
3 8
11 12
19 21
24 30
```

Room 0 se 8 tak, phir 11 se 12, phir 19 se 21, phir 24 se 30 tak bhara hai. Khaali hisse 3, 7 aur 3 minute ke hain. 2 switch-on allowed hain, to sirf ek hissa light band kar sakta hai.

## Samasya samjho

- Theek `k` lambai ka hissa light ko jalta rakhta hai.
- Raat ki pehli entry hamesha ek switch-on hoti hai.
- Visits overlap kar sakti hain, ek doosre ke andar ho sakti hain, ya kisi bhi order me aa sakti hain.

> **Note:** Sirf khaali hisse maayne rakhte hain. Visits jud jaane ke baad student kitni der baitha, iska koi asar nahi.

## Hal tak pahuncho

### Example 1: chhoti visits ke upar ek lambi visit

Visits 0 se 50, 10 se 12, 60 se 61 aur 64 se 65 lo. Jodne par blocks 0 se 50, 60 se 61 aur 64 se 65 bante hain, khaali hisse 10 aur 3. Zyada se zyada 2 switch-on ke liye ek hissa `k` se lamba ho sakta hai, to `k = 3`.

**Kyun ye example?** 10 se 12 wali chhoti visit jaldi khatam hoti hai, aur agla gap usse naapne par 48 minute ka nakli hissa ban jaata.

### Brute force

`k` par binary search karo aur har guess ke liye har visit ke pehle ki saari visits dekh kar switch-on gino. Ek guess me hi ek arab se zyada steps.

### Optimal

Visits ko start time se sort karo. Ab tak ka sabse bada end rakho; agli start usse baad ho to antar ek khaali hissa hai. Pehle ke alawa, `k` se lamba har hissa ek switch-on aur jodta hai. To zyada se zyada `m - 1` hisse `k` se lambe ho sakte hain. Hisse bade se chhote sort karo: `k` ko `m`-th wale tak pahunchna hoga. `m` se kam hisse hon to jawab 0.

## Code likho

Input padho, `smallestWait` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:study-room-light-wait-timer-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: agli start ko pichhli visit ke end se milana, ab tak ke sabse bade end se nahi.

**Pehle visits ko gaps me badlo; phir sawaal sirf sorted gap lambai ka hai.**
