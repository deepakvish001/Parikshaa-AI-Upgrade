## Samasya

**Island 1 se island n tak jaane ke sabse kam coins batao.**

```text
Input   Output
6 6     1
1 2
3 2
3 4
4 6
5 1
6 5
```

Islands 2, 3 aur 4 wala raasta sirf ek baar bahaav ke ulte jaata hai. Island 5 wala raasta do baar ulta jaata hai, bhale hi usme channels kam hain.

## Samasya samjho

- Bahaav ke saath muft hai, ulte jaane ka 1 coin.
- Channels ki koi limit nahi: har ek ko kai baar use kar sakte ho.
- `-1` tabhi hota hai jab direction chahe jo ho, dono islands ko channels ki koi chain nahi jodti.

> **Note:** Sirf coins ginte hain. Bahut lamba muft safar chhote paid safar se accha hai.

## Hal tak pahuncho

### Example 1: ek hi island tak do raaste

Channels 1 se 2, 3 se 2 aur 3 se 1 lo. Island 1 se 2 tak muft ja sakte ho. Island 3 tak 1 coin lagta hai, 3 se 1 wale channel ke seedha ulte.

**Kyun ye example?** Shuru se ek muft aur ek paid move hai, to dikhta hai ki pehle kaun aata hai.

### Brute force

Saare channels par baar baar chalkar costs ghatao jab tak kuch na badle. 50000 islands ki nadi me 100000 moves par karib 50000 passes lagte hain.

### Optimal

Har channel ko do moves samjho, `a` se `b` kharcha 0 aur `b` se `a` kharcha 1. Ek deque rakho. Aage wala island lo aur uske moves try karo. Cost ghate to muft move wala island aage aur paid move wala peeche daalo. Deque cost ke kram me rehta hai, isliye kaam linear hai.

## Code likho

Input padho, `fewestCoins` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:river-boats-coins-against-the-run]]

Time complexity O(n + m) hai aur extra space O(n + m) hai.

Aam galti: saadi queue lagana. Wo sabse kam channels dhoondti hai, aur island ki pehli dikhi cost sabse chhoti nahi ho sakti.

**Costs 0 aur 1 hon to deque priority queue ka kaam karta hai.**
