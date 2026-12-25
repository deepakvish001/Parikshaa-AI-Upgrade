## Samasya

**Har din saaf tunnels dekh kar crew chuno, taaki expected total fee sabse kam ho.**

```text
Input     Output
2 3       7.500000000
3 2 1 2
5 1 1
4 1 2
```

Crew 1 ka pehla din bekaar ho hi nahi sakta. Uske baad bachi tunnel wala exact crew, crew 1 se sasta hai.

## Samasya samjho

- Din ke paise lagte hain, chahe chuni tunnel band thi ya nahi.
- Lists overlap ho sakti hain, aur ek crew ko kai din bula sakte ho.
- `-1` sirf tab hota hai jab koi tunnel kisi list me na ho.

> **Note:** Jawab kismat par lambe samay ka average hai, kisi ek lucky run ka kharcha nahi.

## Hal tak pahuncho

### Example 1: teen tunnels ke liye ek crew

Ek crew tunnels 1, 2 aur 3 ko fee 2 par leta hai. Kuch saaf na ho to pehla din pakka kaam aata hai: 2. Ek saaf ho to 3 me se 2 chunaav kaam ke hain, to ausatan 1.5 din: 3. Do saaf hon to 3 me se 1 kaam ka, to 3 din: 6. Total 2 + 3 + 6 = 11.

**Kyun ye example?** Isse dikhta hai ki band tunnels kam hone par bekaar din kaise badhte hain.

### Brute force

"fee plus agli values ka average" wali equation saare sets par tab tak dohrao jab tak thehre nahi. Ise sainkdon sweeps chahiye.

### Optimal

Bekaar din kuch nahi badalta, to is set ka sabse accha crew wahi rehta hai. Maano uski list me s tunnels hain, unme u band. Nayi tunnel lagne me ausatan s / u din lagte hain, aur u me se har ek barabar mumkin hai. To `E = fee * s / u + average of E[next]`. Har agla set bada hai, isliye sets poore se khaali tak bharo aur crews par minimum lo.

## Code likho

Input padho, `cheapestClearing` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:blind-crews-rockfall-tunnels-b-run]]

Time complexity O(2^n · m · n) hai aur extra space O(2^n) hai.

Aam galti: wo crew lena jo aaj ki progress ke liye sabse sasta hai. Wo aisi tunnels chhod sakta hai jinhe khatam karna mehenga ho.

**Jo chaal usi state par lautaye, use loop se nahi, ek division se hal karte hain.**
