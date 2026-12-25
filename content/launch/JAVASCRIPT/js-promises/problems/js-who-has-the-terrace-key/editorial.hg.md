## Samasya

**Jab har jawab promise ban kar aata hai to naamon ko ek ek karke kaise follow karte ho?**

```text
Input       Output
5 2         asked 2 4 3 1
0 4 1 3 0   holder 1
```

Chaar students se poochha jaata hai, order 2, 4, 3, 1. Har naam tabhi pata chalta hai jab pehle wala promise fulfil ho, aur aakhri wala 0 jawab deta hai.

## Samasya samjho

- `ask` roll turant nahi deta, isliye saadha `while` loop use padh nahi sakta.
- Output dikhata hai kis se poochha gaya, isliye kisi se do baar poochhna dikh jaata hai.

> **Note:** repeat ko sawaal se pehle pakadna hai, baad mein nahi.

## Hal tak pahuncho

### Example 1: start se door ek loop

Students 1 se 3 ka jawab 2, 3 aur 2 hai, aur hum 1 se shuru karte hain. 1 se poochha, 2 mila, 2 se poochha, 3 mila, 3 se poochha, 2 mila. Roll 2 set mein hai, isliye callback -1 return karta hai. Student 1 ka naam dobara kabhi nahi aaya, to sirf start ko dhoondne wala ise chook jaata.

**Kyun ye example?** loop kahin bhi band ho sakta hai, isliye saare poochhe gaye rolls yaad rakhe jaate hain.

### Brute force

Poochhe gaye rolls array mein rakho aur har sawaal se pehle usmein dhoondo. Sahi hai, par das hazaar students par ye dhoondna lagbhag paanch crore comparisons ban jaata hai.

### Optimal

`step(roll)` likho: roll ko mark karo, `ask` call karo aur `then` lagao. Callback mein `0` par roll return karo, mark kiye hue naam par -1, warna `step(next)` return karo. `then` se promise return karne par bahar wala promise uska wait karta hai, isliye aakhri jawab poori chain se hota hua caller tak pahunchta hai. Har student ek hi baar sambhala jaata hai.

## Code likho

Input padho, `findKey` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: `step(next)` ko bina `return` call karna, to bahar wala promise `undefined` ke saath fulfil ho jaata hai jabki khoj abhi chal rahi hai.

**Agla promise return karo, chain uska wait karegi.**
