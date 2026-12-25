## Samasya

**Buses ko sabse lambe kram me lagao jisme koi route lagataar teen baar na ho.**

```text
Input   Output
1 1 7   ccaccbcc
```

Route `c` par 7 buses hain aur baaki sirf 2. Do separators se `c` ke zyada se zyada do wale teen blocks bante hain, to 6 + 2 = 8.

## Samasya samjho

- Ginti upper limit hai: koi bus ruki reh sakti hai.
- Do barabar letters saath theek hain; teen nahi.
- Sabse badi length wale kai boards ho sakte hain.

> **Note:** Jaanch sirf length aur board ke do niyamon ki hoti hai.

## Hal tak pahuncho

### Example 1: ek bada route aur ek chhota

`a = 5`, `b = 1`, `c = 0` lo. `a`, `a` likho. Teesra `a` blocked hai, to `b` jaata hai. Phir `a`, `a`. Ab `a` blocked hai aur `b` khatam, to board `aabaa` par ruk jaata hai aur ek `a` bach jaata hai.

**Kyun ye example?** Isse dikhta hai ki buses sirf ek wajah se chhootti hain: ek route itna bada hai ki baaki use alag nahi kar sakte.

### Brute force

Har step par har allowed letter try karo aur states yaad rakhte hue sabse lamba result rakho. Ginti 7 ke aas-paas ho to chalta hai, par 10^5 buses me states bahut zyada hain.

### Optimal

Sabse mushkil se jagah paane wala dher sabse bada wala hai, isliye jab bhi allowed ho use hi lo. Teeno ginti dekho aur sabse badi wo lo jiska letter end me pehle se do baar na ho. Jab sabse bada blocked ho, agla wala run todta hai aur bada dher aage chalta hai. Jab kuch allowed na ho, to sirf bada letter bacha hai, aur koi doosra kram use zyada nahi rakh sakta tha, kyunki har doosri bus separator ban chuki hai ya abhi use ho sakti hai. Har step me teen comparisons lagte hain.

## Code likho

Input padho, `longestBoard` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-bus-route-order-no-tri-run]]

Time complexity O(a + b + c) hai aur extra space O(a + b + c) hai.

Aam galti: har baar sabse bade route ke do letters saath likhna. `a = 7`, `b = 2` par isse 8 ki jagah 6 letters aate hain.

**Sabse bada dher pehle kharch karo, aur run tabhi todo jab majboori ho.**
