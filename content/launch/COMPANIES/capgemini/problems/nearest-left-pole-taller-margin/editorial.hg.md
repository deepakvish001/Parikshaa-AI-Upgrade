## Samasya

**Har khambe ke liye left me sabse paas wala khamba batao jo kam se kam `d` uncha ho.**

```text
Input           Output
6 3             0 1 0 3 1 0
10 6 8 4 7 12
```

Height 6 wale khambe 2 ko 9 chahiye, aur khambe 1 ki 10 hai. Height 4 wale khambe 4 ko 7 chahiye, aur khambe 3 ki 8 hai. Khambe 5 ko 10 chahiye aur use khambe 1 tak peeche jaana padta hai.

## Samasya samjho

- Sirf left wale khambe ginte hain, aur sabse paas wala accha khamba jeetta hai.
- Antar kam se kam `d` hona chahiye; theek `d` kaafi hai.
- Jawab 1 se shuru hone wala khambe ka number hai, aur 0 matlab koi nahi.

> **Note:** Sabse paas wala uncha khamba hamesha jawab nahi hota, kyunki wo `d` se kam uncha ho sakta hai.

## Hal tak pahuncho

### Example 1: do khambe chhodne wala wire

`d` = 3 aur heights 12, 7, 8, 6 lo. Aakhri khambe ko 9 chahiye. Khambe 3 ki 8 aur khambe 2 ki 7 hai, dono chhote hain, to wire khambe 1 par jaata hai. Khambe 4 se pehle stack me khambe 1 aur 3 hain, heights 12 aur 8.

**Kyun ye example?** Khamba 2 stack se hat jaata hai, kyunki khamba 3 paas bhi hai aur uncha bhi, par khamba 1 neeche bana rehta hai.

### Brute force

Har khambe se left me tab tak chalo jab tak kaafi uncha khamba na mile. Koi na mile to 100000 khambon par ye karib 5 billion steps hain.

### Optimal

Jis khambe ke baad utna hi ya usse uncha khamba aa gaya, wo dobara kabhi nahi chuna jaayega, to use hata do. Jo bachta hai wo ek stack hai jisme neeche se upar heights strictly ghatti hain. Kam se kam `h[i] + d` height wale khambe stack ke neeche wale hisse me hote hain, to binary search unme sabse upar wala dhoondh leta hai, jo sabse paas hai. Jawab ke baad khambe `i` se unche na hone wale pop karo aur use push karo. Har khamba ek baar push aur pop hota hai.

## Code likho

Input padho, `wirePoles` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:nearest-left-pole-taller-margi-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: kaafi uncha khamba milne tak pop karte jaana. Baad wale chhote khambe ko wahi khamba chahiye ho sakta hai jo tumne phenk diya.

**Sirf wahi pop karo jo sabke liye bekaar ho; baaki me bina hataye search karo.**
